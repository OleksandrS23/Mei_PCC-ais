import { Request, response, Response } from "express";
import { prisma } from "../prisma";
import ApplicationError from "../utils/standarizeError";

type CreatePayload = {
  description: string;
  totaldistance: number;
  status_id: number;
  vehicletype_id: number;
  area_id: number;
};

class VehicleController {
  public async create(req: Request, res: Response): Promise<Response> {
    const {
      description,
      totaldistance,
      status_id,
      vehicletype_id,
      area_id,
    }: CreatePayload = req.body;

    if (
      !description ||
      !totaldistance ||
      !status_id ||
      !vehicletype_id ||
      !area_id
    )
      return ApplicationError.handle(res, 400);

    const checkTypeExists = await prisma.vehicletype.findFirst({
      where: {
        vehicletype_id,
      },
    });

    const checkAreaExists = await prisma.area.findFirst({
      where: {
        area_id,
      },
    });

    if (!checkTypeExists || !checkAreaExists) {
      return ApplicationError.handle(res, 400);
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        description,
        totaldistance,
        status_id,
        vehicletype_id,
        area_id,
      },
    });

    return res.status(201).json(vehicle);
  }

  public async index(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;

    if (!id) return ApplicationError.handle(res, 400);

    const vehicle = await prisma.vehicle.findFirst({
      where: {
        vehicle_id: +id,
        deleted: false,
      },
      include: {
        vehiclearearef: true,
      },
    });

    if (!vehicle) return ApplicationError.handle(res, 404);
    else return res.json(vehicle);
  }

  public async show(req: Request, res: Response) {
    const vehicles = await prisma.vehicle.findMany({
      where: {
        deleted: false,
      },
      include: {
        vehiclearearef: true,
        vehicletyperef: true,
        vehiclestatusref: true,
      },
    });

    if (!vehicles) return ApplicationError.handle(res, 404);
    else return res.json(vehicles);
  }

  public async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { description } = req.body;

    if (!id || !description) return ApplicationError.handle(res, 400);

    const verify = await prisma.vehicle.findFirst({
      where: {
        vehicle_id: +id,
        deleted: false,
      },
    });

    if (!verify) return ApplicationError.handle(res, 404);

    const vehicle = await prisma.vehicle.update({
      where: {
        vehicle_id: verify.vehicle_id,
      },
      data: {
        description: description,
      },
    });

    console.log(vehicle);

    return res.status(200).json(vehicle);
  }

  public async destroy(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;

    if (!id) return ApplicationError.handle(res, 400);

    const result = await prisma.vehicle.updateMany({
      where: {
        vehicle_id: +id,
        deleted: false,
      },
      data: {
        deleted: true,
      },
    });

    if (result.count == 0) {
      return ApplicationError.handle(res, 404);
    }
    return res.status(204).end();
  }
}

export default new VehicleController();
