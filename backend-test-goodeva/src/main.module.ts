import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TodoModule } from "./todo/module/todo.module";
import { TodoController } from "./todo/controller/todo.controller";

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TodoModule
    ],
    controllers: [
        TodoController
    ]
})
export class MainModule {}
