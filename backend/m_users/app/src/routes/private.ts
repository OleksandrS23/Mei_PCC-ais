import { Router } from "express";
import { Request, Response } from "express";
import UserController from "../controllers/UserController";

const privates = Router();

privates.get("/me", UserController.index);
privates.put("/", UserController.update);
privates.delete("/", UserController.destroy);

export default privates;
