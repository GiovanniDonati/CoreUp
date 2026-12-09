import type { Request, Response } from "express";
import {
  createSprintSchema,
  listSprintsQuerySchema,
  sprintEntity,
  updateSprintSchema,
} from "./sprint.schema";
import { SprintService } from "./sprint.service";

export class SprintController {
  private sprintService: SprintService;

  constructor() {
    this.sprintService = new SprintService();
  }

  list = async (req: Request, res: Response) => {
    const { projectId } = listSprintsQuerySchema.parse(req.query);
    const sprints = await this.sprintService.listSprints(projectId);
    res.json(sprints);
  };

  create = async (req: Request, res: Response) => {
    const data = createSprintSchema.parse(req.body);
    const sprint = await this.sprintService.createSprint(data);
    res.status(201).json(sprint);
  };

  getById = async (req: Request, res: Response) => {
    const id = sprintEntity.shape.id.parse(req.params.id);
    const sprint = await this.sprintService.getSprintById(id);
    res.json(sprint);
  };

  update = async (req: Request, res: Response) => {
    const id = sprintEntity.shape.id.parse(req.params.id);
    const data = updateSprintSchema.parse(req.body);
    const sprint = await this.sprintService.updateSprint(id, data);
    res.json(sprint);
  };

  remove = async (req: Request, res: Response) => {
    const id = sprintEntity.shape.id.parse(req.params.id);
    await this.sprintService.deleteSprint(id);
    res.status(204).end();
  };
}
