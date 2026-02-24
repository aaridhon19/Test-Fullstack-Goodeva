import { Expose, Type } from "class-transformer";

export class Todo {
    @Expose({ name: "id" })
    id: string;

    @Expose({ name: "title" })
    title: string;

    @Expose({ name: "status" })
    status: string;

    @Expose({ name: "problem_desc" })
    problemDesc?: string | null;

    @Expose({ name: "ai_recommendation" })
    aiRecommendation?: string | null;

    @Expose({ name: "created_at" })
    @Type(() => Number)
    createdAt: bigint;

    @Expose({ name: "updated_at" })
    @Type(() => Number)
    updatedAt: bigint;

    constructor(data?: Partial<Todo>) {
        Object.assign(this, data);
    }
}
