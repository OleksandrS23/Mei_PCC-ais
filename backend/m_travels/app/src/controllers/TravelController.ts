import { Request, response, Response } from "express";
import { prisma } from "../prisma";
import ApplicationError from "../utils/standarizeError";
import geo from "../utils/getLocationFaker";
import calcMinutes from "../utils/calcMinutes";

type CreatePayload = {
  vehicle_id: number;
};

type EndPayload = {
  feedback: string;
};

class TravelController {
  public async create(req: Request, res: Response): Promise<Response> {
    const { vehicle_id }: CreatePayload = req.body;
    const { user_id } = req.headers;
    console.log(user_id);

    if (!vehicle_id || !user_id) return ApplicationError.handle(res, 400);

    const { longitude, latitude } = geo();

    try {
      const newLocation = await prisma.geo.create({
        data: {
          latitude,
          longitude,
        },
      });

      const newTravel = await prisma.travel.create({
        data: {
          vehicle_id: +vehicle_id,
          user_id: +user_id,
          geo_start_id: newLocation.geo_id,
        },
        include: {
          vehicle: true,
          status: true,
        },
      });
      return res.status(201).json(newTravel).end();
    } catch (err){
      console.log(err)
      return ApplicationError.handle(res, 500);
    }
  }

  public async end(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { feedback }: EndPayload = req.body;

    if (!id || !feedback) return ApplicationError.handle(res, 400);

    const verify = await prisma.travel.findFirst({
      where: {
        travel_id: +id,
      },
    });

    if (!verify) return ApplicationError.handle(res, 404);

    const { longitude, latitude } = geo();
    const newLocation = await prisma.geo.create({
      data: {
        latitude,
        longitude,
      },
    });
    const end = new Date();
    const travel = await prisma.travel.update({
      where: {
        travel_id: +verify.travel_id,
      },
      data: {
        geo_end_id: newLocation.geo_id,
        end_date: end,
        status_id: 2,
        total_time: calcMinutes(end, verify.start_date),
        total_distance: 10,
        travelfeedback: feedback,
      },
    });
    return res.status(200).json(travel).end();
  }

  public async show(req: Request, res: Response): Promise<Response> {
    const { user_id } = req.headers;

    if (!user_id) return ApplicationError.handle(res, 400);

    const travels = await prisma.travel.findMany({
      where: {
        user_id: +user_id,
      },
    });

    //Error
    if (!travels) return ApplicationError.handle(res, 400);

    //Success
    return res.status(200).json(travels);
  }

  public async index(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;

    if (!id) return ApplicationError.handle(res, 400);

    const travel = await prisma.travel.findFirst({
      where: {
        travel_id: +id,
      },
    });

    //Error
    if (!travel) return ApplicationError.handle(res, 400);

    //Success
    return res.status(200).json(travel);
  }

  public async update(req: Request, res: Response): Promise<Response> {
    // const { id } = req.params;
    // const { description } = req.body;

    // if (!id || !description)
    //   return ApplicationError.handle(res,400)

    // const verify = await prisma.vehicle.findFirst({
    //   where: {
    //     Vehicle_ID: +id,
    //     Deleted: false,
    //   }
    // })

    // if(!verify)
    //   return ApplicationError.handle(res,404)

    // const vehicle = await prisma.vehicle.update({
    //   where: {
    //     Vehicle_ID: verify.Vehicle_ID,
    //   },
    //   data: {
    //     Description: description,
    //   },
    // });

    // console.log(vehicle)

    // return res.status(200).json(vehicle);
    return ApplicationError.handle(res, 200, "Update Ok");
  }

  public async destroy(req: Request, res: Response): Promise<Response> {
    //   const { id } = req.params;

    //   if (!id) return ApplicationError.handle(res,400)

    //   const result = await prisma.vehicle.updateMany({
    //     where: {
    //       Vehicle_ID: +id,
    //       Deleted: false,
    //     },
    //     data: {
    //       Deleted: true,
    //     },
    //   });

    //   if(result.count == 0){
    //     return ApplicationError.handle(res,404)
    //   }
    //   return res.status(204).end();
    // }
    return ApplicationError.handle(res, 200, "Delete Ok");
  }
}

export default new TravelController();
