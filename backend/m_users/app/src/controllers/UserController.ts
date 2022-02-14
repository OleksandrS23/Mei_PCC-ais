import { Request, Response } from "express";
import { prisma } from "../prisma";
import axios from "axios";
import ApplicationError from "../utils/standarizeError";

//numero de rounds que ele usa para encriptar
const SALT = 10;

type CreateUserPayload = {
  name: string;
  email: string;
  password: string;
  userType_id?: number;
};

type UpdateUserPayload = {
  name?: string;
  password?: string;
};

class UserController {
  public async index(req: Request, res: Response): Promise<Response> {
    const { user_id } = req.headers;

    if (!user_id) return res.status(401);

    const user = await prisma.user.findFirst({
      where: {
        user_id: +user_id,
      },
      include: {
        usertype: true,
      },
    });

    const { Password, ...rest } = user;

    return res.json(rest);
  }

  public async create(req: Request, res: Response) {
    const {
      name,
      email,
      password,
      userType_id = 2,
    }: CreateUserPayload = req.body;

    if (!name || !email || !password) {
      return res.status(422).json({ message: "Invalid data." });
    }

    //tipo 2 é para user normal 1-> admin
    if (userType_id != 2) {
      return;
    }

    const userAlreadyExists = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (userAlreadyExists)
      return res.status(422).json({
        message: "Email already in use.",
      });

    const user = await prisma.user.create({
      data: {
        email,
        name,
        usertype_id: userType_id,
      },
    });
    try {
      const response = await axios.post(
        process.env.MICROSERVICE_AUTH + "/internal/insert_identity",
        {
          id: user.user_id,
          email: user.email,
          password: password,
          role: "Cliente",
        }
      );
      if (response.status == 201) {
        return res.status(201).json(user).end();
      } else {
        await prisma.user.delete({
          where: { user_id: user.user_id },
        });
        return ApplicationError.handle(res, 400);
      }
    } catch (error) {
      await prisma.user.delete({
        where: { user_id: user.user_id },
      });
      return ApplicationError.handle(res, 400);
    }

    return ApplicationError.handle(res, 400);
  }

  public async update(req: Request, res: Response): Promise<Response> {
    const { user_id } = req.headers;
    let { name }: UpdateUserPayload = req.body;

    if (!user_id) return res.status(401);

    const user = await prisma.user.update({
      where: {
        user_id: +user_id,
      },
      data: {
        name,
      },
    });

    return res.json(user);
  }

  public async destroy(req: Request, res: Response): Promise<Response> {
    const { user_id } = req.headers;

    if (!user_id) return res.status(401);

    await prisma.user.update({
      where: {
        user_id: +user_id,
      },
      data: { deleted: true },
    });
    return res.status(204).end();
  }
}

export default new UserController();
