import { Router } from "express";
import { Request, Response } from "express";
import TravelController from "../controllers/TravelController";

const privates = Router();

privates.post("/start", TravelController.create);
privates.post("/end/:id", TravelController.end);
privates.get("/:id", TravelController.index);
privates.get("/", TravelController.show);
// privates.get("/", TravelController.show);
privates.delete("/:id", TravelController.destroy);
privates.put("/:id", TravelController.update);

export default privates;
