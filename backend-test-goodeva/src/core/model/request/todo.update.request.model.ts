import { Expose } from "class-transformer";
import { IsEnum, IsString, ValidateIf } from "class-validator";
import { StatusTodo } from "generated/prisma/enums";

export class TodoUpdateRequest {
    @IsEnum(StatusTodo)
    @Expose({ name: "status" })
    status: StatusTodo;

    @ValidateIf((o) => o.status === StatusTodo.PROBLEM)
    @IsString()
    @Expose({ name: "problem_desc" })
    problemDesc?: string | null;
}
