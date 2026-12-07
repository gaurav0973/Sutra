"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Backdrop } from "@/components/backdrop";
import { ChatLayout } from "@/components/chat/chat-layout";
import { Message } from "@/components/chat/message-bubble";
import { Sidebar } from "@/components/chat/sidebar";

interface Conversation {
    id: string;
    title: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

interface ChatClientProps {
    userId: string;
    initialConversations?: Conversation[];
    activeConversationId?: string | null;
    initialMessages?: Message[];
}

// Stable defaults: a fresh [] on every render would look like new props.
const noConversations: Conversation[] = [];
const noMessages: Message[] = [];

export default function ChatClient({
    userId,
    initialConversations = noConversations,
    activeConversationId = null,
    initialMessages = noMessages,
}: ChatClientProps) {
    const router = useRouter();
    const [input, setInput] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [isStreaming, setIsStreaming] = useState(false);
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
    const [activeConvId, setActiveConvId] = useState<string | null>(activeConversationId);

    // The reply being streamed, and the thread it belongs to.
    const streamRef = useRef<{ controller: AbortController; conversationId: string | null } | null>(null);

    const stopStream = useCallback(() => {
        streamRef.current?.controller.abort();
        streamRef.current = null;
        setIsStreaming(false);
    }, []);

    // Leaving the page stops the reply. pagehide covers navigating away, when
    // the browser may otherwise keep the request running.
    useEffect(() => {
        const abort = () => streamRef.current?.controller.abort();
        window.addEventListener("pagehide", abort);
        return () => {
            window.removeEventListener("pagehide", abort);
            abort();
        };
    }, []);

    // Take new conversations from the server during render, not in an effect.
    const [serverConversations, setServerConversations] = useState(initialConversations);
    if (serverConversations !== initialConversations) {
        setServerConversations(initialConversations);
        setConversations(initialConversations);
    }

    useEffect(() => {
        const stream = streamRef.current;
        // Reopening the thread that is still replying keeps the live messages.
        if (stream && activeConversationId && stream.conversationId === activeConversationId) return;
        stopStream();
        setActiveConvId(activeConversationId);
        setMessages(initialMessages);
    }, [activeConversationId, initialMessages, stopStream]);

    const handleDeleteConversation = useCallback(
        async (convId: string): Promise<boolean> => {
            try {
                const res = await fetch(`/api/conversations/${convId}`, {
                    method: "DELETE",
                });
                if (res.ok) {
                    setConversations((prev) => prev.filter((c) => c.id !== convId));
                    if (activeConvId === convId) {
                        stopStream();
                        setActiveConvId(null);
                        setMessages([]);
                        router.push(`/chat/${userId}`);
                    }
                }
                return res.ok;
            } catch (err) {
                console.error("Failed to delete conversation:", err);
                return false;
            }
        },
        [activeConvId, router, userId, stopStream]
    );

    const sendMessage = useCallback(async () => {
        if (!input.trim() || isStreaming) return;

        const userMessage: Message = {
            role: "user",
            content: input,
        };

        setMessages((prev) => [...prev, userMessage]);
        const currentInput = input;
        setInput("");
        setIsStreaming(true);

        const stream = { controller: new AbortController(), conversationId: activeConvId };
        streamRef.current = stream;
        // False once the user has moved to another thread.
        const isCurrent = () => streamRef.current === stream;

        // Add empty assistant message that will be streamed into
        setMessages((prev) => [
            ...prev,
            { role: "assistant", content: "" },
        ]);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: currentInput,
                    conversationId: activeConvId,
                }),
                signal: stream.controller.signal,
            });

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const reader = res.body?.getReader();
            if (!reader) throw new Error("No readable stream");

            const decoder = new TextDecoder();
            let buffer = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done || !isCurrent()) break;

                buffer += decoder.decode(value, { stream: true });

                // Process complete lines
                const lines = buffer.split("\n");
                buffer = lines.pop() || ""; // Keep incomplete line in buffer

                for (const line of lines) {
                    if (!line.trim()) continue;

                    try {
                        const parsed = JSON.parse(line);

                        if (parsed.done) {
                            break;
                        }

                        // Sync dynamic conversation ID creation
                        if (parsed.conversationId) {
                            const newId = parsed.conversationId;
                            stream.conversationId = newId;
                            setActiveConvId(newId);
                            // Update browser URL silently
                            window.history.pushState(null, "", `/chat/${userId}?c=${newId}`);

                            // Update local conversation list
                            const newConv: Conversation = {
                                id: newId,
                                title: currentInput.trim().substring(0, 30) || "New Chat",
                                userId,
                                createdAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                            };
                            setConversations((prev) => [newConv, ...prev]);
                        }

                        if (parsed.token) {
                            setMessages((prev) => {
                                const updated = [...prev];
                                const lastMsg = updated[updated.length - 1];
                                if (lastMsg && lastMsg.role === "assistant") {
                                    updated[updated.length - 1] = {
                                        ...lastMsg,
                                        content: lastMsg.content + parsed.token,
                                    };
                                }
                                return updated;
                            });
                        }

                        if (parsed.error) {
                            setMessages((prev) => {
                                const updated = [...prev];
                                const lastMsg = updated[updated.length - 1];
                                if (lastMsg && lastMsg.role === "assistant") {
                                    updated[updated.length - 1] = {
                                        ...lastMsg,
                                        content: parsed.error,
                                    };
                                }
                                return updated;
                            });
                        }
                    } catch {
                        // Skip malformed JSON lines
                    }
                }
            }
        } catch {
            // An abort lands here too; the screen now shows something else.
            if (!isCurrent()) return;
            setMessages((prev) => {
                const updated = [...prev];
                const lastMsg = updated[updated.length - 1];
                if (lastMsg && lastMsg.role === "assistant" && !lastMsg.content) {
                    updated[updated.length - 1] = {
                        ...lastMsg,
                        content:
                            "Something went wrong while contacting the server. Please try again.",
                    };
                }
                return updated;
            });
        } finally {
            if (isCurrent()) {
                streamRef.current = null;
                setIsStreaming(false);
            }
        }
    }, [input, isStreaming, activeConvId, userId]);

    return (
        <div className="flex h-dvh w-full overflow-clip">
            <Backdrop />

            <Sidebar
                conversations={conversations}
                activeConversationId={activeConvId}
                onDeleteConversation={handleDeleteConversation}
                userId={userId}
                open={sidebarOpen}
                mobileOpen={mobileSidebarOpen}
                onCloseMobile={() => setMobileSidebarOpen(false)}
            />

            <div className="min-w-0 flex-1">
                <ChatLayout
                    messages={messages}
                    inputValue={input}
                    onInputChange={setInput}
                    onSend={sendMessage}
                    isStreaming={isStreaming}
                    userId={userId}
                    sidebarOpen={sidebarOpen}
                    mobileSidebarOpen={mobileSidebarOpen}
                    onToggleSidebar={() => setSidebarOpen((v) => !v)}
                    onToggleMobileSidebar={() => setMobileSidebarOpen((v) => !v)}
                />
            </div>
        </div>
    );
}
