import { StatusTodo } from "generated/prisma/enums";
import { TodoEntity } from "src/core/entity/todo.entity";
import { ConverterUpdateInfo } from "src/core/model/internal/converter.update.info.model";
import { TodoCreateRequest } from "src/core/model/request/todo.create.request.model";
import { TodoUpdateRequest } from "src/core/model/request/todo.update.request.model";
import { Todo } from "src/core/model/todo.model";
import { compareStringIsDiff } from "src/core/util/helper.util";

export class TodoConverter {
    static convertUpsertRequestToEntity(request: TodoCreateRequest): TodoEntity {
        return new TodoEntity({
            id: "",
            title: request.title,
            status: StatusTodo.ON_GOING,
            createdAt: BigInt(Date.now())
        });
    }

    static convertUpsertRequestToEntityUpdate(
        request: TodoUpdateRequest,
        currentEntity: TodoEntity
    ): ConverterUpdateInfo<TodoEntity> {
        let hasDiff: boolean = false;

        if (compareStringIsDiff(currentEntity.status, request.status)) {
            currentEntity.status = request.status;
            hasDiff = true;
        }

        if (compareStringIsDiff(currentEntity.problemDesc, request.problemDesc)) {
            currentEntity.problemDesc = request.problemDesc;
            hasDiff = true;
        }

        if (hasDiff) {
            currentEntity.updatedAt = BigInt(Date.now());
        }

        return new ConverterUpdateInfo({
            hasDiff: hasDiff,
            data: currentEntity
        });
    }

    static convertTodoEntitiesToModels(entities?: (TodoEntity | null)[]): Todo[] {
        if (!entities) {
            return [];
        }
        return entities
            .map((entity: TodoEntity) => this.convertTodoEntityToModel(entity))
            .filter((todo): todo is Todo => todo !== null);
    }

    static convertTodoEntityToModel(entity?: TodoEntity | null): Todo | null {
        if (!entity) {
            return null;
        }
        return new Todo({
            id: entity.id,
            title: entity.title,
            status: entity.status,
            problemDesc: entity.problemDesc,
            aiRecommendation: entity.aiRecommendation,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt || undefined
        });
    }
}
