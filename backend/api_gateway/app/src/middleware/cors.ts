import { Request, Response, NextFunction } from "express";


export function cors(req: Request, res: Response, next: NextFunction) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization' ) // 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT ,DELETE');
  next();
}
