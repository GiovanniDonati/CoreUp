import { z } from "zod";

export const sprintEntity = z.object({
  id: z.string().uuid(),
  title: z.string().max(200),
  description: z.string().max(500).nullable(),
  projectId: z.string().uuid(),
  createdAt: z.date(),
  startedAt: z.date(),
  endedAt: z.date().nullable(),
});

export const createSprintSchema = z.object({
  title: sprintEntity.shape.title,
  description: sprintEntity.shape.description.optional(),
  projectId: sprintEntity.shape.projectId,
  startedAt: z.coerce.date().optional(),
});

export const updateSprintSchema = z.object({
  title: sprintEntity.shape.title.optional(),
  description: sprintEntity.shape.description.optional(),
  startedAt: z.coerce.date().optional(),
  endedAt: z.coerce.date().nullable().optional(),
});

export const listSprintsQuerySchema = z.object({
  projectId: sprintEntity.shape.projectId.optional(),
});

export const sprintResponseSchema = sprintEntity;

export type SprintEntity = z.infer<typeof sprintEntity>;
export type CreateSprintSchemaInput = z.infer<typeof createSprintSchema>;
export type UpdateSprintSchemaInput = z.infer<typeof updateSprintSchema>;
export type ListSprintsQueryInput = z.infer<typeof listSprintsQuerySchema>;
export type SprintResponseSchemaInput = z.infer<typeof sprintResponseSchema>;
