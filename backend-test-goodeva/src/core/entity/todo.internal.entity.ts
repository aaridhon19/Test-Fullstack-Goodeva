import { StatusTodo } from "generated/prisma/enums";


export class TodoInternalEntity {
    id: string;
    title: string;
    status: StatusTodo;
    problem_desc?: string | null;
    ai_recommendation?: string | null;
    created_at: bigint;
    updated_at?: bigint | null;
}
