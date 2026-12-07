"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    isStreaming: boolean;
    placeholder?: string;
}

export function ChatInput({
    value,
    onChange,
    onSend,
    isStreaming,
    placeholder = "Weave a new thread...",
}: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
        }
    }, [value]);

    function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
        // While an input method is composing, Enter picks a word.
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    }

    return (
        <div className="card-chai focus-within:border-card-edge-hover focus-within:ring-[3px] focus-within:ring-ring/30">
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                aria-label="Message"
                disabled={isStreaming}
                rows={1}
                className="block max-h-[200px] min-h-12 w-full resize-none bg-transparent px-4 pt-3 text-base leading-normal outline-none placeholder:text-muted-foreground disabled:opacity-50 sm:text-sm"
            />

            <div className="flex items-center justify-between gap-2 px-3 pb-3">
                <span className="pl-1 text-xs text-muted-foreground">Sutra · Fast</span>
                <span className="ml-auto text-xs text-muted-foreground max-sm:hidden">
                    Enter to send, Shift+Enter for a new line
                </span>
                <Button
                    type="button"
                    variant="solid"
                    size="icon"
                    onClick={onSend}
                    disabled={isStreaming || !value.trim()}
                    aria-label="Send message"
                >
                    <ArrowUp />
                </Button>
            </div>
        </div>
    );
}
