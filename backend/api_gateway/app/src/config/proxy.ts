import express, { Request } from "express";
import proxy from "express-http-proxy";
import { authVerify } from "../middleware/authentication";

type Route = {
  originalPath: string;
  targetPath: string;
  authentication: Boolean;
  paths: Array<string>;
};

export function MyProxy(
  app: express.Application,
  microservice: string,
  connection: string,
  routeToApply: Route
) {
  const { originalPath, targetPath, authentication } = routeToApply;
  const source = `/${microservice}${
    originalPath == "/" ? "" : "/" + originalPath
  }`;
  if (authentication) {
    app.use(
      source,
      authVerify,
      proxy(connection, {
        proxyReqPathResolver: function (req: Request) {
          return targetPath == "/" ? req.url : "/" + targetPath + req.url;
        },
      })
    );
  } else {
    app.use(
      source,
      proxy(connection, {
        proxyReqPathResolver: function (req: Request) {
          return targetPath == "/" ? req.url : "/" + targetPath + req.url;
        },
      })
    );
  }
}
