import { Router } from "express";
import AuthController from "../controllers/AuthController";
import ApplicationError from "../utils/standarizeError";
import RabbitmqServer from "../service/RabbitmqServer";

const publics = Router();

publics.post("/login", AuthController.login);
publics.post("/reset", AuthController.resetHandler);
publics.post("/password", AuthController.resetPassword);
publics.use("*", (req, res) => {
  return ApplicationError.handle(res, 404);
});

export default publics;
