import { Expose } from "class-transformer";
import { IsString } from "class-validator";

export class TodoQueryParamRequest {
    @IsString()
    @Expose({ name: "search" })
    search: string;
}
