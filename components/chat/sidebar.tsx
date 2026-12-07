"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";

interface Conversation {
    id: string;
    title: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

interface SidebarProps {
    conversations?: Conversation[];
    activeConversationId?: string | null;
    onDeleteConversation: (id: string) => Promise<boolean>;
    userId: string;
    open: boolean;
    mobileOpen: boolean;
    onCloseMobile: () => void;
}

export function Sidebar({
    conversations = [],
    activeConversationId = null,
    onDeleteConversation,
    userId,
    open,
    mobileOpen,
    onCloseMobile,
}: SidebarProps) {
    const [pending, setPending] = useState<Conversation | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const drawerRef = useRef<HTMLElement>(null);

    // Move focus into the phone drawer, and give it back on close.
    useEffect(() => {
        if (!mobileOpen) return;
        const opener = document.activeElement as HTMLElement | null;
        // The drawer is still hidden on the first frame of its transition.
        const timer = window.setTimeout(() => drawerRef.current?.focus(), 50);
        return () => {
            window.clearTimeout(timer);
            opener?.focus();
        };
    }, [mobileOpen]);

    function closeDialog() {
        setPending(null);
        setError(null);
    }

    async function confirmDelete() {
        if (!pending) return;
        setBusy(true);
        setError(null);
        const deleted = await onDeleteConversation(pending.id);
        setBusy(false);
        if (deleted) closeDialog();
        else setError("The thread could not be deleted. Please try again.");
    }

    return (
        <>
            {mobileOpen && (
                <div className="fixed inset-0 z-30 bg-black/55 md:hidden" onClick={onCloseMobile} aria-hidden="true" />
            )}

            <aside
                ref={drawerRef}
                tabIndex={-1}
                aria-label="Threads"
                onKeyDown={(e) => e.key === "Escape" && onCloseMobile()}
                className={cn(
                    "flex h-full shrink-0 flex-col overflow-hidden border-r border-card-edge",
                    "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:w-72 max-md:bg-background",
                    "motion-safe:transition-[width,translate,visibility] motion-safe:duration-300",
                    mobileOpen ? "max-md:visible" : "max-md:invisible max-md:-translate-x-full",
                    open ? "md:w-64" : "md:invisible md:w-0 md:border-r-0",
                )}
            >
                <h2 className="px-4 py-5 text-sm font-medium whitespace-nowrap">Threads</h2>

                <div className="flex-1 overflow-y-auto px-2 pb-4">
                    {conversations.length === 0 ? (
                        <p className="px-2 text-sm text-muted-foreground">
                            No threads yet. Start a conversation to see it here.
                        </p>
                    ) : (
                        <ul className="space-y-1">
                            {conversations.map((conv) => {
                                const active = conv.id === activeConversationId;
                                return (
                                    <li
                                        key={conv.id}
                                        className={cn(
                                            "group flex items-center gap-1 rounded-md pr-1 transition-colors duration-200",
                                            active
                                                ? "bg-accent text-foreground"
                                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                        )}
                                    >
                                        <Link
                                            href={`/chat/${userId}?c=${conv.id}`}
                                            onClick={onCloseMobile}
                                            aria-current={active ? "page" : undefined}
                                            className="min-w-0 flex-1 truncate rounded-md px-2 py-2 text-sm"
                                        >
                                            {conv.title}
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => setPending(conv)}
                                            aria-label={`Delete thread: ${conv.title}`}
                                            className="flex size-7 shrink-0 items-center justify-center rounded-md transition-opacity hover:text-red-600 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100 dark:hover:text-red-400"
                                        >
                                            <Trash2 className="size-3.5" aria-hidden="true" />
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </aside>

            <ConfirmDialog
                open={pending !== null}
                title="Delete this thread?"
                confirmLabel="Delete thread"
                cancelLabel="Keep it"
                busyLabel="Deleting"
                busy={busy}
                error={error}
                onConfirm={confirmDelete}
                onCancel={closeDialog}
            >
                &quot;{pending?.title}&quot; and all of its messages will be permanently deleted. This cannot be undone.
            </ConfirmDialog>
        </>
    );
}
