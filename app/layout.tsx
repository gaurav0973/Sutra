import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider, ThemeScript } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
    title: "Sutra AI: a thread connecting ideas",
    description: "Step into a non-linear chat space. Explore branching paths, recall contexts, and build a connected library of your intelligence.",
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
                <ClerkProvider appearance={clerkAppearance}>
                    <ThemeProvider>{children}</ThemeProvider>
                </ClerkProvider>
            </body>
        </html>
    );
}
