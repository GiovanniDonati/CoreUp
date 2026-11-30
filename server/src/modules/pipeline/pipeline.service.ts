import { CreateError } from "../../exceptions/create-error";
import { ErrorCode } from "../../exceptions/error-codes";
import { PipelineRepository } from "./pipeline.repository";
import type {
  CreatePipelineSchemaInput,
  CreatePipelineStageSchemaInput,
  ReorderPipelineStagesSchemaInput,
  UpdatePipelineSchemaInput,
  UpdatePipelineStageSchemaInput,
} from "./pipeline.schema";

const pipelineNotFound = (id: string) =>
  new CreateError(ErrorCode.NOT_FOUND, { message: `Pipeline ${id} não encontrado` });

const stageNotFound = (id: string) =>
  new CreateError(ErrorCode.NOT_FOUND, { message: `Etapa ${id} não encontrada` });

const stageOrderMismatch = () =>
  new CreateError(ErrorCode.BAD_REQUEST, {
    message: "stageIds deve conter exatamente as etapas do pipeline, sem repetições",
  });

export class PipelineService {
  private pipelineRepository: PipelineRepository;

  constructor() {
    this.pipelineRepository = new PipelineRepository();
  }

  createPipeline(data: CreatePipelineSchemaInput) {
    return this.pipelineRepository.create(data);
  }

  listPipelines() {
    return this.pipelineRepository.findAll();
  }

  async getPipelineById(id: string) {
    const pipeline = await this.pipelineRepository.findById(id);
    if (!pipeline) throw pipelineNotFound(id);
    return pipeline;
  }

  async updatePipeline(id: string, data: UpdatePipelineSchemaInput) {
    await this.getPipelineById(id);
    return this.pipelineRepository.update(id, data);
  }

  async deletePipeline(id: string) {
    await this.getPipelineById(id);
    return this.pipelineRepository.delete(id);
  }

  async addStage(pipelineId: string, data: CreatePipelineStageSchemaInput) {
    await this.getPipelineById(pipelineId);
    const last = await this.pipelineRepository.findLastStage(pipelineId);
    const pipelineOrder = last ? last.pipelineOrder + 1 : 0;
    return this.pipelineRepository.createStage(pipelineId, pipelineOrder, data);
  }

  async getStageById(pipelineId: string, stageId: string) {
    const stage = await this.pipelineRepository.findStage(pipelineId, stageId);
    if (!stage) throw stageNotFound(stageId);
    return stage;
  }

  async updateStage(pipelineId: string, stageId: string, data: UpdatePipelineStageSchemaInput) {
    await this.getStageById(pipelineId, stageId);
    return this.pipelineRepository.updateStage(stageId, data);
  }

  async deleteStage(pipelineId: string, stageId: string) {
    await this.getStageById(pipelineId, stageId);
    await this.pipelineRepository.deleteStage(stageId);

    const remaining = await this.pipelineRepository.findStages(pipelineId);
    await this.pipelineRepository.updateStageOrders(remaining.map((stage) => stage.id));
  }

  async reorderStages(pipelineId: string, data: ReorderPipelineStagesSchemaInput) {
    await this.getPipelineById(pipelineId);
    const stages = await this.pipelineRepository.findStages(pipelineId);

    const requested = new Set(data.stageIds);
    const isExactPermutation =
      requested.size === data.stageIds.length &&
      requested.size === stages.length &&
      stages.every((stage) => requested.has(stage.id));
    if (!isExactPermutation) throw stageOrderMismatch();

    await this.pipelineRepository.updateStageOrders(data.stageIds);
    return this.pipelineRepository.findStages(pipelineId);
  }
}
