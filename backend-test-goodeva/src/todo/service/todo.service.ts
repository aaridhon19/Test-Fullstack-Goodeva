import { Injectable } from "@nestjs/common";
import { DefaultResult } from "src/core/alias/core.alias";
import { composeDefaultResponseResult } from "src/core/util/response.util";
import { StatusCodeUtil } from "src/core/util/status.code.util";
import { ConverterUpdateInfo } from "src/core/model/internal/converter.update.info.model";
import { TodoRepository } from "../repository/todo.repository";
import { TodoQueryParamRequest } from "src/core/model/request/todo.query.param";
import { GetTodoByIdResult, GetTodoResults } from "../alias/todo.alias";
import { TodoEntity } from "src/core/entity/todo.entity";
import { Todo } from "src/core/model/todo.model";
import { TodoConverter } from "../converter/todo.converter";
import { TodoCreateRequest } from "src/core/model/request/todo.create.request.model";
import { TodoUpdateRequest } from "src/core/model/request/todo.update.request.model";
import { AiService } from "./ai.service";
import { StatusTodo } from "generated/prisma/enums";

@Injectable()
export class TodoService {
    constructor(
        private readonly todoRepository: TodoRepository,
        private readonly aiService: AiService
    ) {}

    async getAllTodos(queryParams: TodoQueryParamRequest): Promise<GetTodoResults> {
        try {
            const todoEntities: TodoEntity[] = await this.todoRepository.getTodos(queryParams);
            const todos: Todo[] = TodoConverter.convertTodoEntitiesToModels(todoEntities);
            return composeDefaultResponseResult(StatusCodeUtil.OK, todos);
        } catch (error) {
            return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
        }
    }

    async getTodoById(todoId: string): Promise<GetTodoByIdResult> {
        try {
            const todoEntity: TodoEntity | null = await this.todoRepository.getTodoById(todoId);

            if (!todoEntity) {
                return composeDefaultResponseResult(StatusCodeUtil.NOT_FOUND);
            }

            const todo: Todo | null = TodoConverter.convertTodoEntityToModel(todoEntity);

            if (!todo) {
                return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
            }

            return composeDefaultResponseResult(StatusCodeUtil.OK, todo);
        } catch (error) {
            return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
        }
    }

    async createTodo(request: TodoCreateRequest): Promise<DefaultResult> {
        try {
            if (!request.title || request.title.trim() === "") {
                return composeDefaultResponseResult(StatusCodeUtil.BAD_REQUEST);
            }
            const todoEntity: TodoEntity = TodoConverter.convertUpsertRequestToEntity(request);
            const createdTodoEntity: TodoEntity | null = await this.todoRepository.createTodo(todoEntity);

            if (!createdTodoEntity) {
                return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
            }

            return composeDefaultResponseResult(StatusCodeUtil.CREATED);
        } catch (error) {
            return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
        }
    }

    async updateTodoById(todoId: string, request: TodoUpdateRequest): Promise<DefaultResult> {
        const currentEntity: TodoEntity | null = await this.todoRepository.getTodoById(todoId);

        if (!currentEntity) {
            return composeDefaultResponseResult(StatusCodeUtil.NOT_FOUND);
        }

        if (request.status === StatusTodo.PROBLEM && !request.problemDesc) {
            return composeDefaultResponseResult(StatusCodeUtil.BAD_REQUEST);
        }

        if (request.status !== StatusTodo.PROBLEM && request.problemDesc) {
            return composeDefaultResponseResult(StatusCodeUtil.BAD_REQUEST);
        }

        if (request.status === StatusTodo.PROBLEM && request.problemDesc) {
            const aiText = await this.aiService.generateRecommendation(
                request.problemDesc
            );

            currentEntity.aiRecommendation = aiText;
        }

        const updateInfo: ConverterUpdateInfo<TodoEntity> = TodoConverter.convertUpsertRequestToEntityUpdate(
            request,
            currentEntity
        );

        if (!updateInfo.hasDiff) {
            return composeDefaultResponseResult(StatusCodeUtil.OK);
        }

        const resultSuccess: boolean = await this.todoRepository.updateTodoById(
            currentEntity.id,
            updateInfo.data
        );

        if (!resultSuccess) {
            return composeDefaultResponseResult(StatusCodeUtil.INTERNAL_SERVER_ERROR);
        }

        return composeDefaultResponseResult(StatusCodeUtil.OK);
    }
}
