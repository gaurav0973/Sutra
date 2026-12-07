"use client";

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { PanelLeft, Plus } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";
import { ChatInput } from "./chat-input";
import { Message } from "./message-bubble";
import { MessageList } from "./message-list";
import { WelcomeScreen } from "./welcome-screen";

interface ChatLayoutProps {
    messages: Message[];
    inputValue: string;
    onInputChange: (value: string) => void;
    onSend: () => void;
    isStreaming: boolean;
    userId: string;
    sidebarOpen: boolean;
    mobileSidebarOpen: boolean;
    onToggleSidebar: () => void;
    onToggleMobileSidebar: () => void;
}

export function ChatLayout({
    messages,
    inputValue,
    onInputChange,
    onSend,
    isStreaming,
    userId,
    sidebarOpen,
    mobileSidebarOpen,
    onToggleSidebar,
    onToggleMobileSidebar,
}: ChatLayoutProps) {
    const hasMessages = messages.length > 0;

    return (
        <div className="flex h-full flex-col">
            <header className="flex shrink-0 items-center justify-between gap-2 px-3 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={onToggleMobileSidebar}
                        aria-label="Toggle threads"
                        aria-expanded={mobileSidebarOpen}
                    >
                        <PanelLeft />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="max-md:hidden"
                        onClick={onToggleSidebar}
                        aria-label="Toggle threads"
                        aria-expanded={sidebarOpen}
                    >
                        <PanelLeft />
                    </Button>
                    <Link href="/" className="rounded-md">
                        <Logo />
                    </Link>
                </div>

                <div className="flex items-center gap-1 sm:gap-3">
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/chat/${userId}`} aria-label="New thread">
                            <Plus />
                            <span className="max-sm:hidden">New thread</span>
                        </Link>
                    </Button>
                    <ThemeSwitcher />
                    <div className="flex size-8 items-center justify-center">
                        <UserButton appearance={{ elements: { avatarBox: "size-8" } }} />
                    </div>
                </div>
            </header>

            <main className="flex min-h-0 flex-1 flex-col">
                {!hasMessages ? (
                    <WelcomeScreen
                        inputValue={inputValue}
                        onInputChange={onInputChange}
                        onSend={onSend}
                        isStreaming={isStreaming}
                    />
                ) : (
                    <>
                        <MessageList messages={messages} isStreaming={isStreaming} />

                        <div className="shrink-0 px-4 pb-4">
                            <div className="mx-auto max-w-3xl">
                                <ChatInput
                                    value={inputValue}
                                    onChange={onInputChange}
                                    onSend={onSend}
                                    isStreaming={isStreaming}
                                    placeholder="Continue the thread..."
                                />
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
