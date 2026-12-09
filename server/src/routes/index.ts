import { Router } from "express";
import { pipelineRouter } from "../modules/pipeline/pipeline.route";
import { projectRouter } from "../modules/project/project.route";
import { sprintRouter } from "../modules/sprint/sprint.route";

export const RootRoutes: Router = Router();

RootRoutes.use("/projects", projectRouter);
RootRoutes.use("/pipelines", pipelineRouter);
RootRoutes.use("/sprints", sprintRouter);

RootRoutes.get('/', (req, res) => {
  res.json({ message: 'Server is on!' });
});
