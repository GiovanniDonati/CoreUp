import { Router } from "express";
import { pipelineRouter } from "../modules/pipeline/pipeline.route";
import { projectRouter } from "../modules/project/project.route";

export const RootRoutes: Router = Router();

RootRoutes.use("/projects", projectRouter);
RootRoutes.use("/pipelines", pipelineRouter);

RootRoutes.get('/', (req, res) => {
  res.json({ message: 'Server is on!' });
});
