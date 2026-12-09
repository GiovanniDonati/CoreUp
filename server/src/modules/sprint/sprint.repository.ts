import { prisma } from "../../config/prisma";
import type { Sprint } from "../../generated/prisma";
import {
  type CreateSprintSchemaInput,
  type UpdateSprintSchemaInput,
} from "./sprint.schema";

export class SprintRepository {
  async create(data: CreateSprintSchemaInput): Promise<Sprint> {
    return prisma.sprint.create({
      data: {
        ...data,
        startedAt: data.startedAt ?? new Date(),
      },
    });
  }

  async findById(id: string): Promise<Sprint | null> {
    return prisma.sprint.findUnique({ where: { id } });
  }

  async findAll(projectId?: string): Promise<Sprint[]> {
    return prisma.sprint.findMany({
      where: projectId ? { projectId } : undefined,
      orderBy: { createdAt: "desc" },
    });
  }

  async update(id: string, data: UpdateSprintSchemaInput): Promise<Sprint> {
    return prisma.sprint.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.sprint.delete({ where: { id } });
  }
}
