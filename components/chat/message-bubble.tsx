"use client";

import { MarkdownRenderer } from "./markdown-renderer";
import { StreamingIndicator } from "./streaming-indicator";

export type Message = {
    role: "user" | "assistant";
    content: string;
};

interface MessageBubbleProps {
    message: Message;
    isStreaming?: boolean;
}

export function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
    if (message.role === "user") {
        return (
            <div className="flex justify-end">
                <div className="max-w-[85%] rounded-xl bg-secondary px-4 py-3 text-secondary-foreground sm:max-w-[75%]">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
                        {message.content}
                    </p>
                </div>
            </div>
        );
    }

    if (isStreaming && !message.content) {
        return <StreamingIndicator />;
    }

    return (
        <div className="card-chai min-w-0 p-4 sm:p-5">
            <MarkdownRenderer content={message.content} />
        </div>
    );
}
