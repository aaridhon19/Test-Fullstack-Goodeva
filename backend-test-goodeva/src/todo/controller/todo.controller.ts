import { Body, Controller, Get, Logger, Param, Post, Patch, Query, Res } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { DefaultResult } from "src/core/alias/core.alias";
import { sendInternalServerErrorResponse, sendResponseByResult } from "src/core/util/response.util";
import { TodoService } from "../service/todo.service";
import { TodoQueryParamRequest } from "src/core/model/request/todo.query.param";
import { GetTodoByIdResult, GetTodoResults } from "../alias/todo.alias";
import { TodoCreateRequest } from "src/core/model/request/todo.create.request.model";
import { TodoUpdateRequest } from "src/core/model/request/todo.update.request.model";
import { Response } from "express";

@Controller({
    path: "todos"
})

export class TodoController {
    private logger: Logger;

    constructor(private todoService: TodoService) {
        this.logger = new Logger(TodoController.name);
    }

    @Get()
    getAllTodos(
        @Query() query: TodoQueryParamRequest,
        @Res() response: Response
    ): void {
        const queryParam: TodoQueryParamRequest = plainToInstance(TodoQueryParamRequest, query, {
            exposeDefaultValues: true,
            enableImplicitConversion: true
        });
        this.todoService
            .getAllTodos(queryParam)
            .then((result: GetTodoResults): void => {
                sendResponseByResult(response, result);
                this.logger.log(`[GET /todos] ${result.statusCode.message}`);
            })
            .catch((error): void => {
                sendInternalServerErrorResponse(response);
                this.logger.error("[GET /todos] Error", error);
            });
    }

    @Get(":id")
    getTodoById(
        @Param("id") id: string,
        @Res() response: Response
    ): void {
        this.todoService
            .getTodoById(id)
            .then((result: GetTodoByIdResult): void => {
                sendResponseByResult(response, result);
                this.logger.log(`[GET /todos/:id] ${result.statusCode.message}`);
            })
            .catch((error): void => {
                sendInternalServerErrorResponse(response);
                this.logger.error("[GET /todos/:id] Error", error);
            });
    }

    @Post()
    createTodo(
        @Body() requestBody: TodoCreateRequest,
        @Res() response: Response
    ): void {
        const requestData: TodoCreateRequest = plainToInstance(TodoCreateRequest, requestBody, {
            enableImplicitConversion: true,
            enableCircularCheck: true
        });

        this.todoService
            .createTodo(requestData)
            .then((result: DefaultResult): void => {
                sendResponseByResult(response, result);
                this.logger.log(`[POST /todos] ${result.statusCode.message}`);
            })
            .catch((error: any): void => {
                sendInternalServerErrorResponse(response);
                this.logger.error("[POST /todos] Error", error);
            });
    }

    @Patch(":id")
    updateTodoStatusById(
        @Param("id") todoId: string,
        @Body() requestBody: TodoUpdateRequest,
        @Res() response: Response
    ): void {
        const requestData: TodoUpdateRequest = plainToInstance(TodoUpdateRequest, requestBody, {
            enableImplicitConversion: true
        });

        this.todoService
            .updateTodoById(todoId, requestData)
            .then((result: DefaultResult): void => {
                sendResponseByResult(response, result);
                this.logger.log(`[PATCH /todos/:id] ${result.statusCode.message}`);
            })
            .catch((error): void => {
                sendInternalServerErrorResponse(response);
                this.logger.error("[PATCH /todos/:id] Error", error);
            });
    }
}
