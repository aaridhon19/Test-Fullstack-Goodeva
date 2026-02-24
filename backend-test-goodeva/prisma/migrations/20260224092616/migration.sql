-- CreateEnum
CREATE TYPE "StatusTodo" AS ENUM ('ON_GOING', 'COMPLETED', 'PROBLEM');

-- CreateTable
CREATE TABLE "Todo" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "status" "StatusTodo" NOT NULL DEFAULT 'ON_GOING',
    "problem_desc" VARCHAR(255),
    "ai_recommendation" TEXT,
    "created_at" BIGINT NOT NULL,
    "updated_at" BIGINT,

    CONSTRAINT "Todo_pkey" PRIMARY KEY ("id")
);
