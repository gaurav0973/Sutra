import { llmWithTools } from "./client";
import { SYSTEM_PROMPT } from "./system-prompt";
import { SystemMessage } from "@langchain/core/messages";
import type { MessagesAnnotation } from "@langchain/langgraph";
import type { RunnableConfig } from "@langchain/core/runnables";

export async function callModel(state: typeof MessagesAnnotation.State, config?: RunnableConfig) {
    // config carries the abort signal to the model request.
    const response = await llmWithTools.invoke([
        new SystemMessage(SYSTEM_PROMPT),
        ...state.messages,
    ], config);
    return {
        messages: [response],
    };
}
