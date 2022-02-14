import { Decimal } from "@prisma/client/runtime";
import { Request, response, Response } from "express";
import { prisma } from "../prisma";
import ApplicationError from "../utils/standarizeError";

type CreatePayload = {
  vehicletype: string;
  cost: number;
};

type UpdatePayload = {
  cost: number;
};

class VehicleTypeController {
  public async create(req: Request, res: Response): Promise<Response> {
    const { vehicletype, cost }: CreatePayload = req.body;

    if (!vehicletype || !cost) return ApplicationError.handle(res, 400);

    const vehicleType = await prisma.vehicletype.create({
      data: {
        vehicletype,
        costmin: +cost,
      },
    });

    return res.status(201).json(vehicleType);
  }

  public async index(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;

    if (!id) return ApplicationError.handle(res, 400);

    const vehicleType = await prisma.vehicletype.findFirst({
      where: {
        vehicletype_id: +id,
      },
    });

    if (!vehicleType) return ApplicationError.handle(res, 404);
    else return res.json(vehicleType);
  }

  public async show(req: Request, res: Response) {
    const vehiclesTypes = await prisma.vehicletype.findMany();

    if (!vehiclesTypes) return ApplicationError.handle(res, 404);
    else return res.status(200).json(vehiclesTypes);
  }

  public async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { cost }: UpdatePayload = req.body;

    if (!id || !cost) return ApplicationError.handle(res, 400);

    const verify = await prisma.vehicletype.findFirst({
      where: {
        vehicletype_id: +id,
      },
    });

    if (!verify) return ApplicationError.handle(res, 404);

    const vehicleType = await prisma.vehicletype.update({
      where: {
        vehicletype_id: verify.vehicletype_id,
      },
      data: {
        costmin: +cost,
      },
    });

    return res.status(200).json(vehicleType);
  }
}

export default new VehicleTypeController();
