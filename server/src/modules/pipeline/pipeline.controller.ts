import type { Request, Response } from "express";
import {
  createPipelineSchema,
  createPipelineStageSchema,
  pipelineEntity,
  pipelineStageEntity,
  reorderPipelineStagesSchema,
  updatePipelineSchema,
  updatePipelineStageSchema,
} from "./pipeline.schema";
import { PipelineService } from "./pipeline.service";

export class PipelineController {
  private pipelineService: PipelineService;

  constructor() {
    this.pipelineService = new PipelineService();
  }

  list = async (_req: Request, res: Response) => {
    const pipelines = await this.pipelineService.listPipelines();
    res.json(pipelines);
  };

  create = async (req: Request, res: Response) => {
    const data = createPipelineSchema.parse(req.body);
    const pipeline = await this.pipelineService.createPipeline(data);
    res.status(201).json(pipeline);
  };

  getById = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const pipeline = await this.pipelineService.getPipelineById(id);
    res.json(pipeline);
  };

  update = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const data = updatePipelineSchema.parse(req.body);
    const pipeline = await this.pipelineService.updatePipeline(id, data);
    res.json(pipeline);
  };

  remove = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    await this.pipelineService.deletePipeline(id);
    res.status(204).end();
  };

  addStage = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const data = createPipelineStageSchema.parse(req.body);
    const stage = await this.pipelineService.addStage(id, data);
    res.status(201).json(stage);
  };

  updateStage = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const stageId = pipelineStageEntity.shape.id.parse(req.params.stageId);
    const data = updatePipelineStageSchema.parse(req.body);
    const stage = await this.pipelineService.updateStage(id, stageId, data);
    res.json(stage);
  };

  removeStage = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const stageId = pipelineStageEntity.shape.id.parse(req.params.stageId);
    await this.pipelineService.deleteStage(id, stageId);
    res.status(204).end();
  };

  reorderStages = async (req: Request, res: Response) => {
    const id = pipelineEntity.shape.id.parse(req.params.id);
    const data = reorderPipelineStagesSchema.parse(req.body);
    const stages = await this.pipelineService.reorderStages(id, data);
    res.json(stages);
  };
}
