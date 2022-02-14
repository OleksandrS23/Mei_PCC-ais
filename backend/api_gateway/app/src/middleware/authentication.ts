import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import ApplicationError from "../utils/standarizeError";
import axios from "axios";

export async function authVerify(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization;

  if (!token) return ApplicationError.handle(res, 401);

  try {
    const { status, data } = await axios.get(
      process.env.MICROSERVICE_AUTHENTICATION + "/internal/verify",
      {
        headers: { authorization: token },
      }
    );

    if (status === 401) return ApplicationError.handle(res, 401);

    const { user_id, role } = data;

    if (!user_id || !role) return ApplicationError.handle(res, 401);

    req.headers["user_id"] = `${user_id}`;
    req.headers["role"] = role;
    next();
  } catch (error) {
    console.log(error);
    return ApplicationError.handle(res, 401);
  }
}
