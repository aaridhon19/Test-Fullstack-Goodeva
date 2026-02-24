import { Expose } from "class-transformer";
import { IsString } from "class-validator";

export class TodoCreateRequest {
    @IsString()
    @Expose({ name: "title" })
    title: string;
}
