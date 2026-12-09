import { CreateError } from "../../exceptions/create-error";
import { ErrorCode } from "../../exceptions/error-codes";
import { ProjectService } from "../project/project.service";
import { SprintRepository } from "./sprint.repository";
import type {
  CreateSprintSchemaInput,
  UpdateSprintSchemaInput,
} from "./sprint.schema";

const sprintNotFound = (id: string) =>
  new CreateError(ErrorCode.NOT_FOUND, { message: `Sprint ${id} não encontrada` });

const invalidSprintDates = () =>
  new CreateError(ErrorCode.BAD_REQUEST, {
    message: "A data de término não pode ser anterior à data de início",
  });

export class SprintService {
  private sprintRepository: SprintRepository;
  private projectService: ProjectService;

  constructor() {
    this.sprintRepository = new SprintRepository();
    this.projectService = new ProjectService();
  }

  async createSprint(data: CreateSprintSchemaInput) {
    await this.projectService.getProjectById(data.projectId);
    return this.sprintRepository.create(data);
  }

  listSprints(projectId?: string) {
    return this.sprintRepository.findAll(projectId);
  }

  async getSprintById(id: string) {
    const sprint = await this.sprintRepository.findById(id);
    if (!sprint) throw sprintNotFound(id);
    return sprint;
  }

  async updateSprint(id: string, data: UpdateSprintSchemaInput) {
    const current = await this.getSprintById(id);

    const startedAt = data.startedAt ?? current.startedAt;
    const endedAt = data.endedAt !== undefined ? data.endedAt : current.endedAt;
    if (endedAt && endedAt < startedAt) throw invalidSprintDates();

    return this.sprintRepository.update(id, data);
  }

  async deleteSprint(id: string) {
    await this.getSprintById(id);
    return this.sprintRepository.delete(id);
  }
}
