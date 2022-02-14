import { Request, Response, NextFunction } from "express";
import { compare, hash } from "bcryptjs";
import { prisma } from "../prisma";
import { sign, verify } from "jsonwebtoken";
import ApplicationError from "../utils/standarizeError";
import verifyBacklist from "../service/verifyBacklist";
import genCode from "../utils/genCode";
import { resolve } from "path";
import SendEmailService from "../service/sendEmailService";

type LoginPayload = {
  email: string;
  password: string;
};

type IPayload = {
  sub: string;
  user_id: number;
  role: string;
};

type InsertIdentity = {
  id: number;
  email: string;
  password: string;
  role: string;
};

class AuthController {
  public async login(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password }: LoginPayload = req.body;

      if (email && password) {
        const auth = await prisma.authentication.findFirst({
          where: {
            auth_email: email,
          },
        });
        if (auth == null || !auth) {
          return ApplicationError.handle(res, 400);
        }
        if (auth.deleted) {
          return res
            .status(422)
            .json({ message: "User deleted. Use another email." });
        }

        const validPW = await compare(password, auth.auth_password);

        if (!validPW) {
          return ApplicationError.handle(
            res,
            422,
            "Email or password don't matches!"
          );
        }

        const currentDate = new Date();
        const expire = new Date(currentDate.setDate(currentDate.getDate() + 1));

        const token = await sign(
          {
            user_id: auth.identity_id,
            role: auth.role,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "1d",
          }
        );
        await prisma.access.create({
          data: {
            token,
            expire,
            auth_id: auth.auth_id,
          },
        });

        return res.status(200).json({
          token,
        });
      }

      return ApplicationError.handle(res, 400);
    } catch {
      return ApplicationError.handle(res, 500);
    }
  }

  public async logout(req: Request, res: Response): Promise<Response> {
    const authToken = req.headers.authorization;

    if (!authToken) return ApplicationError.handle(res, 401);

    const [, token] = authToken.split(" ");

    const validate = await prisma.access.findFirst({
      where: {
        invalid: false,
        token,
      },
    });

    if (!validate) return ApplicationError.handle(res, 400);

    const aux = await prisma.access.update({
      where: {
        access_id: validate.access_id,
      },
      data: {
        invalid: true,
      },
    });
    if (aux.invalid)
      return res.status(200).json({ Message: "Log out with success" });
    else return ApplicationError.handle(res, 400);
  }

  public async verifyToken(req: Request, res: Response): Promise<Response> {
    const authToken = req.headers.authorization;

    if (!authToken) return ApplicationError.handle(res, 401);

    const [, token] = authToken.split(" ");

    try {
      //validate if the token provided is valid and force it to be a string using an interface
      const { user_id, role } = verify(
        token,
        process.env.JWT_SECRET
      ) as IPayload;
      if (!user_id || !role) return ApplicationError.handle(res, 401);

      if (!(await verifyBacklist(token)))
        return ApplicationError.handle(res, 401);
      return res.status(200).json({
        user_id: `${user_id}`,
        role,
      });
    } catch (e) {
      console.log(e);
      return ApplicationError.handle(res, 401);
    }
  }

  public async insertIdentity(req: Request, res: Response): Promise<Response> {
    const { id, email, password, role }: InsertIdentity = req.body;

    if (!id || !email || !password || !role)
      return ApplicationError.handle(res, 400);

    const salt = parseInt(process.env.SALT);
    const hashed = await hash(password, salt);
    try {
      await prisma.authentication.create({
        data: {
          auth_email: email,
          auth_password: hashed,
          role: role,
          identity_id: id,
        },
      });

      return res.status(201).json({ Message: "Added." });
    } catch (error) {
      return ApplicationError.handle(res, 500);
    }
  }

  public async resetHandler(req: Request, res: Response): Promise<Response> {
    const { email } = req.body;

    const auth = await prisma.authentication.findFirst({
      where: {
        auth_email: email,
      },
    });

    if (!auth) return res.status(404).json({ message: "Not Found" });

    const addReset = await prisma.reset.create({
      data: {
        auth_id: auth.auth_id,
        code: genCode(),
        active: true,
        reseted: false,
        expire: new Date(new Date().getTime() + 30 * 60000),
        generateDate: new Date(),
      },
    });
    const path = resolve(
      __dirname,
      "..",
      "Views",
      "Emails",
      "ResetPassword.hbs"
    );
    const variables = {
      code: addReset.code,
    };
    await SendEmailService.execute(auth.auth_email, variables, path);

    return res.status(200).json({
      message: "Email sended",
    });
  }

  public async resetPassword(req: Request, res: Response): Promise<Response> {
    const { code, password } = req.body;

    if (!code || !password)
      return res.status(400).json({ message: "Bad Request" });

    const currentDate = new Date();
    const resetVerify = await prisma.reset.findFirst({
      where: {
        code,
      },
    });

    if (resetVerify) {
      if (
        !resetVerify.active ||
        resetVerify.expire <= currentDate ||
        resetVerify.reseted
      )
        return res.status(400).json({ message: "Invalid Code" });

      const salt = parseInt(process.env.SALT);
      const hashed = await hash(password, salt);
      if (hashed) {
        const auth = await prisma.authentication.update({
          where: {
            auth_id: resetVerify.auth_id,
          },
          data: {
            auth_password: hashed,
          },
        });
        if (auth) {
          await prisma.reset.update({
            where: {
              reset_id: resetVerify.reset_id,
            },
            data: {
              reseted: true,
            },
          });
          return res
            .status(200)
            .json({ Message: "Password Reseted with success" })
            .end();
        }
        return res.status(400).json({ Message: "Invalid Code" }).end();
      } else return ApplicationError.handle(res, 500);
    }

    return res.status(400).json({
      message: "Invalid Code",
    });
  }
}

export default new AuthController();
