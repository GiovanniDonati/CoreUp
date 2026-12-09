import { Router } from "express";
import { PipelineController } from "./pipeline.controller";

const controller = new PipelineController();

export const pipelineRouter = Router();

pipelineRouter.get("/", controller.list);
pipelineRouter.post("/", controller.create);
pipelineRouter.get("/:id", controller.getById);
pipelineRouter.patch("/:id", controller.update);
pipelineRouter.delete("/:id", controller.remove);

//Pipeline Stages
pipelineRouter.post("/:id/stages", controller.addStage);
pipelineRouter.patch("/:id/stages", controller.reorderStages);
pipelineRouter.patch("/:id/stage/:stageId", controller.updateStage);
pipelineRouter.delete("/:id/stage/:stageId", controller.removeStage);
