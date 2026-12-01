import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const getGraphStats = createServerFn({ method: "GET" })
  .handler(async () => {
    // In a real app, this would query the database
    return {
      nodesProcessed: "12,482,109",
      activeAgents: 142,
      patternsDiscovered: "482,001",
      avgDiscoveryTime: "450ms"
    };
  });

export const processDataset = createServerFn({ method: "POST" })
  .validator((data: { datasetId: string }) => z.object({ datasetId: z.string() }).parse(data))
  .handler(async ({ data }) => {
    console.log("Processing dataset:", data.datasetId);
    return { status: "processing", jobId: "job_" + Math.random().toString(36).slice(2) };
  });

