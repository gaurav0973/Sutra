import type { TavilyClient } from "@tavily/core";
import { setTimeout as sleep } from "node:timers/promises";

type Options = {
    signal?: AbortSignal;
    intervalMs?: number;
    timeoutMs?: number;
};

/** Tavily research is a job: start it, then poll until it has an answer. */
export async function runResearch(
    client: Pick<TavilyClient, "research" | "getResearch">,
    query: string,
    { signal, intervalMs = 3000, timeoutMs = 180_000 }: Options = {},
) {
    const job = await client.research(query);
    if (!("requestId" in job)) throw new Error("Research did not return a job id");

    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        await sleep(intervalMs, undefined, { signal });
        const result = await client.getResearch(job.requestId);
        if (result.status === "failed") throw new Error("Research failed");
        if (result.status === "completed" && "content" in result) {
            return { content: result.content, sources: result.sources };
        }
    }
    throw new Error("Research timed out");
}
