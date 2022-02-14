import { Router } from "express";
import AuthController from "../controllers/AuthController";
import ApplicationError from '../utils/standarizeError'

const privates = Router();

privates.post("/logout", AuthController.logout);
privates.use("*", (req, res) => {
  return ApplicationError.handle(res,404)
});

export default privates;
