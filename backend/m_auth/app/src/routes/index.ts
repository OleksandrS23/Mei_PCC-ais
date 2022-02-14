import { Router } from "express";
import ApplicationError from '../utils/standarizeError'
import privates from "./private";
import publics from "./public";
import internal from "./internal";

const routes = Router();

routes.use("/private", privates);
routes.use("/public", publics);
routes.use("/internal", internal);
routes.use("*", (req, res) => {
  return ApplicationError.handle(res,404)
});

export default routes;
