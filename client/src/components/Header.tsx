import { Link } from "wouter";
import { Droplet, ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group hover:opacity-90 transition-opacity">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Droplet className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight text-primary font-display">
              जल समाधान
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
              नागरिक पोर्टल
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/admin">
            <a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">प्रशासन लॉगिन</span>
              <span className="sm:hidden">Admin</span>
            </a>
          </Link>
        </nav>
      </div>
    </header>
  );
}
