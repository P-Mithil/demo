import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white">M</div>
                    <span className="text-gradient">MLera</span>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                        <a href="#" className="hover:text-primary transition-colors">Courses</a>
                        <a href="#" className="hover:text-primary transition-colors">Dashboard</a>
                        <a href="#" className="hover:text-primary transition-colors">Community</a>
                    </nav>
                    <div className="h-6 w-px bg-white/10 hidden md:block" />
                    <ThemeToggle />
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/50" />
                </div>
            </div>
        </header>
    );
}
