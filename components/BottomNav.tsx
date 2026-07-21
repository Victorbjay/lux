"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-2 glass z-50 rounded-t-2xl">
      <Link 
        href="/" 
        className={`flex flex-col items-center justify-center transition-all rounded-full p-2 active:scale-90 duration-150 ${isActive('/') ? 'text-primary font-bold scale-105' : 'text-muted-foreground'}`}
      >
        <span className={`material-symbols-outlined ${isActive('/') ? 'fill-1' : ''}`} style={isActive('/') ? { fontVariationSettings: "'FILL' 1" } : {}}>home</span>
        <span className="text-xs mt-1">Home</span>
      </Link>
      <Link 
        href="/artisans" 
        className={`flex flex-col items-center justify-center transition-all rounded-full p-2 active:scale-90 duration-150 ${isActive('/artisans') ? 'text-primary font-bold scale-105' : 'text-muted-foreground hover:text-foreground'}`}
      >
        <span className={`material-symbols-outlined ${isActive('/artisans') ? 'fill-1' : ''}`} style={isActive('/artisans') ? { fontVariationSettings: "'FILL' 1" } : {}}>palette</span>
        <span className="text-xs mt-1">Artisans</span>
      </Link>
      <Link 
        href="/saved" 
        className={`flex flex-col items-center justify-center transition-all rounded-full p-2 active:scale-90 duration-150 ${isActive('/saved') ? 'text-primary font-bold scale-105' : 'text-muted-foreground hover:text-foreground'}`}
      >
        <span className={`material-symbols-outlined ${isActive('/saved') ? 'fill-1' : ''}`} style={isActive('/saved') ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite</span>
        <span className="text-xs mt-1">Saved</span>
      </Link>
      <Link 
        href="/cart" 
        className={`flex flex-col items-center justify-center transition-all rounded-full p-2 active:scale-90 duration-150 ${isActive('/cart') ? 'text-primary font-bold scale-105' : 'text-muted-foreground'}`}
      >
        <span className={`material-symbols-outlined ${isActive('/cart') ? 'fill-1' : ''}`} style={isActive('/cart') ? { fontVariationSettings: "'FILL' 1" } : {}}>shopping_cart</span>
        <span className="text-xs mt-1">Cart</span>
      </Link>
    </nav>
  );
}
