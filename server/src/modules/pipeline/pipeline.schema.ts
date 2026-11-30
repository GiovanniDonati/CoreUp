import { z } from "zod";

export const pipelineEntity = z.object({
  id: z.string().uuid(),
  title: z.string().max(200),
  createdAt: z.date(),
});

export const pipelineStageEntity = z.object({
  id: z.string().uuid(),
  name: z.string().max(200),
  pipelineOrder: z.number().int().nonnegative(),
  pipelineId: z.string().uuid(),
  createdAt: z.date(),
});

export const createPipelineSchema = pipelineEntity.pick({
  title: true,
});

export const updatePipelineSchema = pipelineEntity.partial().pick({
  title: true,
});

export const createPipelineStageSchema = pipelineStageEntity.pick({
  name: true,
});

export const updatePipelineStageSchema = pipelineStageEntity.partial().pick({
  name: true,
});

export const reorderPipelineStagesSchema = z.object({
  stageIds: z.array(pipelineStageEntity.shape.id).min(1),
});

export const pipelineResponseSchema = pipelineEntity;
export const pipelineStageResponseSchema = pipelineStageEntity;

export type PipelineEntity = z.infer<typeof pipelineEntity>;
export type PipelineStageEntity = z.infer<typeof pipelineStageEntity>;
export type CreatePipelineSchemaInput = z.infer<typeof createPipelineSchema>;
export type UpdatePipelineSchemaInput = z.infer<typeof updatePipelineSchema>;
export type CreatePipelineStageSchemaInput = z.infer<typeof createPipelineStageSchema>;
export type UpdatePipelineStageSchemaInput = z.infer<typeof updatePipelineStageSchema>;
export type ReorderPipelineStagesSchemaInput = z.infer<typeof reorderPipelineStagesSchema>;
export type PipelineResponseSchemaInput = z.infer<typeof pipelineResponseSchema>;
export type PipelineStageResponseSchemaInput = z.infer<typeof pipelineStageResponseSchema>;
