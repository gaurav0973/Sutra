import Link from "next/link";
import { Backdrop } from "@/components/backdrop";
import { Logo } from "@/components/logo";
import { ThemeSwitcher } from "@/components/theme-switcher";

function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col overflow-y-clip">
            <Backdrop />
            <header className="flex items-center justify-between px-6 py-5 sm:px-12">
                <Link href="/" className="rounded-md">
                    <Logo />
                </Link>
                <ThemeSwitcher />
            </header>
            <main className="flex flex-1 flex-col items-center justify-center p-6">
                {children}
            </main>
        </div>
    );
}

export default AuthLayout;
