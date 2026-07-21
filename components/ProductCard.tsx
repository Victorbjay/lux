"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  artisan: string;
  priority?: boolean;
}

export default function ProductCard({ id, name, price, image, description, artisan, priority = false }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image, artisan, quantity: 1 });
  };

  return (
    <div className="bg-surface rounded-2xl shadow-sm border border-border/60 overflow-hidden group hover:shadow-xl transition-all duration-500 fade-in-up">
      <Link href={`/product/${id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
            src={image}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        </div>
        <div className="p-6 flex flex-col gap-3 relative bg-surface">
          <div>
            <h3 className="font-headline text-lg font-semibold text-foreground truncate group-hover:text-primary transition-colors">{name}</h3>
            <p className="font-body text-sm text-muted-foreground mt-1">by {artisan}</p>
          </div>
          <p className="font-body text-sm text-muted-foreground line-clamp-2">{description}</p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
            <span className="font-semibold text-lg text-foreground">${price.toFixed(2)}</span>
            <button 
              onClick={handleAddToCart}
              className="bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground shadow-sm active:scale-95 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
              Add
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
