-- CreateTable
CREATE TABLE "Nodes" (
    "id" TEXT NOT NULL,
    "position" JSONB NOT NULL,
    "metadata" TEXT NOT NULL,
    "availableNodeId" TEXT NOT NULL,
    "workflowId" TEXT NOT NULL,

    CONSTRAINT "Nodes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trigger" (
    "id" TEXT NOT NULL,
    "position" JSONB NOT NULL,
    "availableTriggerId" TEXT NOT NULL,
    "workflowId" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "mesured" JSONB NOT NULL,

    CONSTRAINT "Trigger_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Trigger_workflowId_key" ON "Trigger"("workflowId");
