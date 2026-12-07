"use client";

import { useUser } from "@clerk/nextjs";
import { useSyncExternalStore } from "react";
import { ChatInput } from "./chat-input";

interface WelcomeScreenProps {
    inputValue: string;
    onInputChange: (value: string) => void;
    onSend: () => void;
    isStreaming: boolean;
}

const prompts = [
    "Plan my week with focused deep-work blocks.",
    "Summarize this project into a one-page brief.",
    "Draft a launch checklist for my app.",
];

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "morning";
    if (hour < 17) return "afternoon";
    return "evening";
}

const subscribe = () => () => {};
// The server does not know the reader's local time.
const getServerGreeting = () => null;

export function WelcomeScreen({
    inputValue,
    onInputChange,
    onSend,
    isStreaming,
}: WelcomeScreenProps) {
    const greeting = useSyncExternalStore(subscribe, getGreeting, getServerGreeting);
    const { user, isLoaded } = useUser();
    const displayName = user?.firstName || "friend";

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center px-4 py-8">
                <div className="mb-8 space-y-3 text-center">
                    <h1 className="text-2xl font-medium sm:text-3xl">
                        {greeting && isLoaded ? (
                            <>
                                Good {greeting}, <span className="highlight">{displayName}</span>
                            </>
                        ) : (
                            "Welcome"
                        )}
                    </h1>
                    <p className="text-base text-neutral-700 dark:text-neutral-400">
                        Weave a new thread: ask a question, shape an idea, or explore a thought.
                    </p>
                </div>

                <ChatInput
                    value={inputValue}
                    onChange={onInputChange}
                    onSend={onSend}
                    isStreaming={isStreaming}
                />

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {prompts.map((prompt) => (
                        <button
                            key={prompt}
                            type="button"
                            onClick={() => onInputChange(prompt)}
                            className="card-chai p-4 text-left text-sm leading-relaxed text-muted-foreground hover:text-foreground sm:opacity-90 sm:hover:opacity-100 sm:focus-visible:opacity-100"
                        >
                            {prompt}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
