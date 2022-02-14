//PRISMA
import { Router } from "express";
import privates from "./private";
import publics from "./public";
import ApplicationError from "../utils/standarizeError";

const routes = Router();

routes.use("/public", publics);
routes.use("/private", privates);
routes.use("*", (req, res) => {
  return ApplicationError.handle(res, 404);
});

export default routes;
