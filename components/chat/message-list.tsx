"use client";

import { useEffect, useRef } from "react";
import { Message, MessageBubble } from "./message-bubble";

interface MessageListProps {
    messages: Message[];
    isStreaming: boolean;
}

export function MessageList({ messages, isStreaming }: MessageListProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        bottomRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }, [messages, isStreaming]);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
                {messages.map((message, index) => (
                    <div key={index} className="motion-safe:animate-chai-fade">
                        <MessageBubble
                            message={message}
                            isStreaming={isStreaming && index === messages.length - 1}
                        />
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
