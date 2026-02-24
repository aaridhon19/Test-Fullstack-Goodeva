import { TodoEntity } from "src/core/entity/todo.entity";
import { TodoQueryParamRequest } from "src/core/model/request/todo.query.param";

export abstract class TodoRepository {
    abstract getTodos(queryParam: TodoQueryParamRequest): Promise<TodoEntity[]>;
    abstract getTodoById(todoId: string): Promise<TodoEntity | null>;
    abstract createTodo(entity: TodoEntity): Promise<TodoEntity | null>;
    abstract updateTodoById(todoId: string, entity: TodoEntity): Promise<boolean>;
}
