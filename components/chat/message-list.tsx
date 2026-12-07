"use client";

import { useEffect, useRef } from "react";
import { Message, MessageBubble } from "./message-bubble";

interface MessageListProps {
    messages: Message[];
    isStreaming: boolean;
}

export function MessageList({ messages, isStreaming }: MessageListProps) {
    const scrollerRef = useRef<HTMLDivElement>(null);
    // Follow new text only while the reader is at the bottom.
    const followRef = useRef(true);

    // A new message (or another thread) starts following again.
    useEffect(() => {
        followRef.current = true;
    }, [messages.length]);

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (scroller && followRef.current) scroller.scrollTop = scroller.scrollHeight;
    }, [messages, isStreaming]);

    function handleScroll() {
        const el = scrollerRef.current;
        if (el) followRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    }

    return (
        <div ref={scrollerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
                {messages.map((message, index) => (
                    <div key={index} className="motion-safe:animate-chai-fade">
                        <MessageBubble
                            message={message}
                            isStreaming={isStreaming && index === messages.length - 1}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
