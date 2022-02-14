import { Router } from "express";
import { Request, Response } from "express";
import VehicleController from "../controllers/VehicleController";
import VehicleTypeController from "../controllers/VehicleTypeController";

const privates = Router();

//VEHICLES_TYPES
privates.post("/vehicletype", VehicleTypeController.create);
privates.get("/vehicletype", VehicleTypeController.show);
privates.get("/vehicletype/:id", VehicleTypeController.index);
privates.put("/vehicletype/:id", VehicleTypeController.update);

//VEHICLES
privates.post("/", VehicleController.create);
privates.get("/:id", VehicleController.index);
privates.get("/", VehicleController.show);
privates.delete("/:id", VehicleController.destroy);
privates.put("/:id", VehicleController.update);

export default privates;
