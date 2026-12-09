import { Router } from "express";
import { SprintController } from "./sprint.controller";

const controller = new SprintController();

export const sprintRouter = Router();

sprintRouter.get("/", controller.list);
sprintRouter.post("/", controller.create);
sprintRouter.get("/:id", controller.getById);
sprintRouter.patch("/:id", controller.update);
sprintRouter.delete("/:id", controller.remove);
