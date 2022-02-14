//PRISMA
import { Router } from "express";
import privates from "./private";
import publics from "./public";

const routes = Router();

routes.use("/public", publics);
routes.use("/private", privates);
routes.use("*", (req, res) => {
  res.status(404).json({
    status: 404,
    message: "Not Found",
  });
});

export default routes;
