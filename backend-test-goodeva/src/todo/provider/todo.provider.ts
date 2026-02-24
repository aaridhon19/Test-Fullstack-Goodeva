import { PrismaService } from "src/prisma/prisma.service";
import { TodoRepository } from "../repository/todo.repository";
import { TodoSource } from "../source/todo.source";

export const todoProvider = {
    provide: TodoRepository,
    useFactory: (prismaService: PrismaService) => new TodoSource(prismaService),
    inject: [PrismaService]
};
