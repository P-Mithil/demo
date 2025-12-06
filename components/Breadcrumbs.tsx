import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
    return (
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Home className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
            <ChevronRight className="w-4 h-4 opacity-50" />
            <span className="hover:text-white transition-colors cursor-pointer">Machine Learning</span>
            <ChevronRight className="w-4 h-4 opacity-50" />
            <span className="hover:text-white transition-colors cursor-pointer">Supervised Learning</span>
            <ChevronRight className="w-4 h-4 opacity-50" />
            <span className="text-purple-400 font-medium">Linear Regression</span>
        </nav>
    );
}
