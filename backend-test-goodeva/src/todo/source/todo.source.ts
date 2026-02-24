import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { TodoRepository } from "../repository/todo.repository";
import { TodoEntity } from "src/core/entity/todo.entity";
import { TodoInternalEntity } from "src/core/entity/todo.internal.entity";
import { TodoQueryParamRequest } from "src/core/model/request/todo.query.param";

@Injectable()
export class TodoSource extends TodoRepository {
    private logger = new Logger(TodoSource.name);
    constructor(private readonly prismaService: PrismaService) {
        super();
    }

    async getTodos(queryParam: TodoQueryParamRequest): Promise<TodoEntity[]> {
        try {
            const todoResult: TodoInternalEntity[] = await this.prismaService.todo.findMany({
                where: {
                    title: queryParam.search ? { contains: queryParam.search, mode: "insensitive" } : undefined,
                }
            });
            return todoResult.map((todo: TodoInternalEntity) =>
                new TodoEntity().fromTodoInternalEntity(todo)
            );
        } catch (error) {
            this.logger.error("Error fetching todos", error);
            return [];
        }
    }

    async getTodoById(todoId: string): Promise<TodoEntity | null> {
        try {
            const todoResult: TodoInternalEntity | null = await this.prismaService.todo.findUnique({
                where: { id: todoId }
            });

            if (!todoResult) {
                return null;
            }

            return new TodoEntity().fromTodoInternalEntity(todoResult);
        } catch (error) {
            this.logger.error(`Error fetching todo by ID: ${todoId}`, error);
            return null;
        }
    }

    async createTodo(entity: TodoEntity): Promise<TodoEntity | null> {
        try {
            const createTodoResult = await this.prismaService.todo.create({
                data: {
                    title: entity.title,
                    status: entity.status,
                    created_at: entity.createdAt
                }
            });

            if (createTodoResult === null) {
                return null;
            }

            return new TodoEntity().fromTodoInternalEntity(createTodoResult);
        } catch (error) {
            this.logger.error("Error creating todo", error);
            return null;
        }
    }

    async updateTodoById(todoId: string, entity: TodoEntity): Promise<boolean> {
        try {
            const updateTodoResult = await this.prismaService.todo.update({
                where: { id: todoId },
                data: {
                    title: entity.title,
                    status: entity.status,
                    problem_desc: entity.problemDesc,
                    ai_recommendation: entity.aiRecommendation,
                    updated_at: entity.updatedAt
                }
            });

            return updateTodoResult !== null;
        } catch (error) {
            this.logger.error(`Error updating todo by ID: ${todoId}`, error);
            return false;
        }
    }
}
