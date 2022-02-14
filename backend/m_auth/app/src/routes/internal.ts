import { Router } from "express";
import AuthController from "../controllers/AuthController";
import ApplicationError from "../utils/standarizeError";

const internal = Router();

internal.post("/insert_identity", AuthController.insertIdentity);
internal.get("/verify", AuthController.verifyToken);
internal.use("*", (req, res) => {
  return ApplicationError.handle(res, 404);
});

export default internal;
