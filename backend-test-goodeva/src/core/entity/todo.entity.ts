import { StatusTodo } from "generated/prisma/enums";
import { TodoInternalEntity } from "./todo.internal.entity";


export class TodoEntity {
    id: string;
    title: string;
    status: StatusTodo;
    problemDesc?: string | null;
    aiRecommendation?: string | null;
    createdAt: bigint;
    updatedAt?: bigint | null;

    constructor(data?: Partial<Omit<TodoEntity, "fromTodoInternalEntity">>) {
        if (data) {
            this.id = data.id!;
            this.title = data.title!;
            this.status = data.status!;
            this.problemDesc = data.problemDesc;
            this.aiRecommendation = data.aiRecommendation;
            this.createdAt = data.createdAt!;
            this.updatedAt = data.updatedAt;
        }
    }

    fromTodoInternalEntity(data: TodoInternalEntity): TodoEntity {
        this.id = data.id;
        this.title = data.title;
        this.status = data.status;
        this.problemDesc = data.problem_desc;
        this.aiRecommendation = data.ai_recommendation;
        this.createdAt = data.created_at;
        this.updatedAt = data.updated_at;

        return this;
    }
}
