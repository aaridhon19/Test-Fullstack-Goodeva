import { Module } from "@nestjs/common";
import { PrismaModule } from "src/prisma/prisma.module";
import { todoProvider } from "../provider/todo.provider";
import { TodoService } from "../service/todo.service";
import { AiService } from "../service/ai.service";

@Module({
    imports: [PrismaModule],
    providers: [todoProvider, TodoService, AiService],
    exports: [todoProvider, TodoService]
})
export class TodoModule {}
