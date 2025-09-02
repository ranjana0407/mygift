import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ShoppingCart, User, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-white/40">
      <div className="container mx-auto px-4 py-3 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-fuchsia-400 grid place-items-center text-white font-bold">G</div>
          <span className="font-extrabold text-lg tracking-tight">GiftNova</span>
        </Link>
        <div className="flex-1 max-w-2xl mx-auto hidden md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search flowers, cakes, personalized..." className="pl-9" />
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/account"><User /></Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link to="/cart"><ShoppingCart /></Link>
          </Button>
        </div>
      </div>
      <nav className="w-full overflow-x-auto border-t border-white/40">
        <div className="container mx-auto px-4 py-2 flex gap-3 text-sm">
          {[
            "Flowers",
            "Cakes",
            "Plants",
            "Chocolates",
            "Hampers",
            "Personalized",
          ].map((c) => (
            <Link
              key={c}
              to={`/c/${c.toLowerCase()}`}
              className="px-3 py-1 rounded-full bg-white/60 text-foreground hover:bg-white/80 transition-colors whitespace-nowrap"
            >
              {c}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
