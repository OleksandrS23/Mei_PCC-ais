import express, { application, NextFunction, Request, Response } from "express";
import ApplicationError from "../utils/standarizeError";
import * as bodyParser from "body-parser";
import { MyProxy } from "./proxy";
import { cors } from "../middleware/cors";
import { readFileSync } from "fs";
import { load as original } from "js-yaml";
import { resolve } from "path";

const pathFile = resolve(process.cwd(), "src/config/services.yml");
const { services } = original(readFileSync(pathFile, "utf8"), {
  json: true,
});

class App {
  public express: express.Application;

  constructor() {
    this.express = express();
    this.middlewares();
    this.routes();
  }

  private middlewares() {
    this.express.use(express.json());
    this.express.use(bodyParser.json());
    this.express.use(cors);
    this.express.use(express.urlencoded({ extended: true }));
  }

  private routes(): void {
    services.forEach(({ name, description, connection, paths }) => {
      console.log(`Microservice applied: - ${description}`);

      paths.forEach((route) => {
        MyProxy(this.express, name, connection, route);
      });
      console.log(`\t[Number of root paths: ${paths.length}]\n`);
    });

    this.express.use("*", (req, res, next) => {
      return ApplicationError.handle(res, 404);
    });
  }
}

export default new App().express;
