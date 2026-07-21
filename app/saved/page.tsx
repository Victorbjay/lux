"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

type SavedItem = { id: string; name: string; price: number; image: string; artisan: string; quantity?: number };

export default function SavedPage() {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/saved')
      .then(res => res.json())
      .then(data => {
        setSavedItems(data);
        setLoading(false);
      });
  }, []);

  const handleRemove = async (id: string) => {
    const res = await fetch(`/api/saved?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    setSavedItems(data);
  };

  const handleMoveToCart = async (item: SavedItem) => {
    addToCart({ ...item, quantity: 1 });
    await handleRemove(item.id);
  };

  if (loading) {
    return <div className="pt-32 text-center text-muted-foreground">Loading your wishlist...</div>;
  }

  return (
    <main className="pt-24 pb-32 max-w-7xl mx-auto px-gutter fade-in-up">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-12 border-b border-border pb-6">
        Saved Items
        <span className="text-lg font-body text-muted-foreground ml-4 font-normal tracking-normal">{savedItems.length} {savedItems.length === 1 ? 'Item' : 'Items'}</span>
      </h1>

      {savedItems.length === 0 ? (
        <div className="text-center py-24 bg-muted/50 rounded-3xl border border-dashed border-border">
          <span className="material-symbols-outlined text-6xl text-muted-foreground/50 mb-4">favorite</span>
          <p className="font-body text-xl text-muted-foreground mb-8">You haven&apos;t saved any items yet.</p>
          <Link href="/shop" className="btn-primary">
            Explore the Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedItems.map((item) => (
            <div key={item.id} className="bg-surface rounded-2xl shadow-sm border border-border/60 overflow-hidden group">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => (e.currentTarget.style.display = 'none')} />
                <button 
                  onClick={() => handleRemove(item.id)}
                  className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-muted-foreground hover:text-red-500 transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-bold text-foreground mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">by {item.artisan}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg text-foreground">${item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleMoveToCart(item)}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
