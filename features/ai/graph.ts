import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import type { AIMessage } from "@langchain/core/messages";
import {callModel} from "./call-model"
import { toolNode } from "./client";

function shouldContinue(state: typeof MessagesAnnotation.State) {
    console.log("\nChecking if tool should be called...\n");
    // Only the agent node leads here, so the last message is the model's.
    const lastMessage = state.messages.at(-1) as AIMessage;
    if (lastMessage.tool_calls?.length) {
        console.log("🛠 Tool Call Detected");
        return "tools";
    }
    console.log("✅ No Tool Needed");
    return "__end__";
}
// Build the graph
const workflow = new StateGraph(MessagesAnnotation)
    .addNode("agent", callModel)
    .addNode("tools", toolNode)
    .addEdge("__start__", "agent")
    .addEdge("tools", "agent")
    .addConditionalEdges("agent", shouldContinue);

// compile the graph
export const app = workflow.compile();
