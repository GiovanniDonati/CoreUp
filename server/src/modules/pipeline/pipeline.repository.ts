import { prisma } from "../../config/prisma";
import {
  type CreatePipelineSchemaInput,
  type CreatePipelineStageSchemaInput,
  type PipelineEntity,
  type PipelineStageEntity,
  type UpdatePipelineSchemaInput,
  type UpdatePipelineStageSchemaInput,
} from "./pipeline.schema";

export class PipelineRepository {
  async create(data: CreatePipelineSchemaInput): Promise<PipelineEntity> {
    return prisma.pipeline.create({ data });
  }

  async findById(id: string): Promise<PipelineEntity | null> {
    return prisma.pipeline.findUnique({
      where: { id },
      include: { pipelineStages: { orderBy: { pipelineOrder: "asc" } } },
    });
  }

  async findAll(): Promise<PipelineEntity[]> {
    return prisma.pipeline.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async update(id: string, data: UpdatePipelineSchemaInput): Promise<PipelineEntity> {
    return prisma.pipeline.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.pipeline.delete({ where: { id } });
  }

  async findStages(pipelineId: string): Promise<PipelineStageEntity[]> {
    return prisma.pipelineStage.findMany({
      where: { pipelineId },
      orderBy: { pipelineOrder: "asc" },
    });
  }

  async findLastStage(pipelineId: string): Promise<PipelineStageEntity | null> {
    return prisma.pipelineStage.findFirst({
      where: { pipelineId },
      orderBy: { pipelineOrder: "desc" },
    });
  }

  async createStage(
    pipelineId: string,
    pipelineOrder: number,
    data: CreatePipelineStageSchemaInput,
  ): Promise<PipelineStageEntity> {
    return prisma.pipelineStage.create({ data: { ...data, pipelineId, pipelineOrder } });
  }

  async findStage(pipelineId: string, stageId: string): Promise<PipelineStageEntity | null> {
    return prisma.pipelineStage.findFirst({ where: { id: stageId, pipelineId } });
  }

  async updateStage(
    stageId: string,
    data: UpdatePipelineStageSchemaInput,
  ): Promise<PipelineStageEntity> {
    return prisma.pipelineStage.update({ where: { id: stageId }, data });
  }

  async deleteStage(stageId: string): Promise<void> {
    await prisma.pipelineStage.delete({ where: { id: stageId } });
  }

  async updateStageOrders(stageIds: string[]): Promise<void> {
    await prisma.$transaction(
      stageIds.map((id, index) =>
        prisma.pipelineStage.update({ where: { id }, data: { pipelineOrder: index } }),
      ),
    );
  }
}
