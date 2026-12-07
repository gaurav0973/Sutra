import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider, ThemeScript } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
    title: "Sutra AI: a thread connecting ideas",
    description: "Chat with an assistant that can research the web, and keep every conversation as a thread you can return to.",
};

// Clerk widgets follow the same tokens, so they match in both themes.
const clerkAppearance = {
    variables: {
        colorPrimary: "var(--primary)",
        colorPrimaryForeground: "var(--primary-foreground)",
        colorBackground: "var(--card)",
        colorForeground: "var(--foreground)",
        colorMutedForeground: "var(--muted-foreground)",
        colorInput: "var(--background)",
        colorInputForeground: "var(--foreground)",
        colorNeutral: "var(--foreground)",
        colorDanger: "var(--destructive)",
        fontFamily: "var(--font-manrope)",
        borderRadius: "var(--radius)",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark h-full" suppressHydrationWarning>
            <head>
                <ThemeScript />
            </head>
            <body className="min-h-full">
                <ClerkProvider appearance={clerkAppearance} signInUrl="/sign-in" signUpUrl="/sign-up">
                    <ThemeProvider>{children}</ThemeProvider>
                </ClerkProvider>
            </body>
        </html>
    );
}
