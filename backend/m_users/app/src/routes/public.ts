import { Router } from "express";
import { Request, Response } from "express";
import UserController from "../controllers/UserController";

const publics = Router();

publics.post("/register", UserController.create);

export default publics;
