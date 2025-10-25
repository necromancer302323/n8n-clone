-- CreateEnum
CREATE TYPE "TriggerTypes" AS ENUM ('bidirectionalTrigger');

-- CreateEnum
CREATE TYPE "NodeTypes" AS ENUM ('BiDirectionalNodes');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Workflow" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "nodes" TEXT NOT NULL,
    "edges" TEXT NOT NULL,

    CONSTRAINT "Workflow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TriggerNode" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "X_position" TEXT NOT NULL,
    "Y_position" TEXT NOT NULL,
    "type" "TriggerTypes" NOT NULL,

    CONSTRAINT "TriggerNode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActionNodes" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "X_position" TEXT NOT NULL,
    "Y_position" TEXT NOT NULL,
    "type" "NodeTypes" NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "ActionNodes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Workflow" ADD CONSTRAINT "Workflow_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
