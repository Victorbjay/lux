"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="fixed top-0 w-full z-50 glass fade-in-up">
      <div className="flex justify-between items-center px-gutter h-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <button className="text-foreground active:scale-95 transition-transform md:hidden">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <Link href="/" className="font-headline text-2xl font-bold text-foreground tracking-tighter hover:text-primary transition-colors">
            Local Luxe
          </Link>
        </div>

        <nav className="hidden md:flex gap-8 absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="font-label-md text-muted-foreground hover:text-primary transition-colors">Home</Link>
          <Link href="/artisans" className="font-label-md text-muted-foreground hover:text-primary transition-colors">Artisans</Link>
          <Link href="/shop" className="font-label-md text-muted-foreground hover:text-primary transition-colors">Collection</Link>
          <Link href="/about" className="font-label-md text-muted-foreground hover:text-primary transition-colors">Our Story</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="text-foreground active:scale-95 transition-transform relative hover:text-primary">
            <span className="material-symbols-outlined">shopping_bag</span>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-md animate-in">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
