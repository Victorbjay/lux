"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useParams } from "next/navigation";

const PRODUCT_DATA = {
  id: "5",
  name: "Hand-Thrown Terra Cotta Vessel",
  price: 245.00,
  artisan: "Local Studio",
  description: "Each vessel is individually hand-thrown in our local studio using reclaimed red clay. The unique 'Terra Cotta' finish is achieved through a 48-hour slow-fire process, ensuring that no two pieces are exactly alike. Designed to age gracefully, this piece develops a beautiful patina over time, telling the story of its place in your home.",
  images: [
    "/terracotta_1.png",
    "/terracotta_2.png",
    "/terracotta_3.png"
  ],
  colors: [
    { name: "Terra Cotta", hex: "#C55E40" },
    { name: "Sage", hex: "#81B29A" },
    { name: "Cream", hex: "#E2DBD5" }
  ],
  sizes: ["Small", "Medium", "Large"]
};

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({
      id: PRODUCT_DATA.id,
      name: PRODUCT_DATA.name,
      price: PRODUCT_DATA.price,
      image: PRODUCT_DATA.images[0],
      artisan: PRODUCT_DATA.artisan,
      quantity: quantity
    });
  };

  const handleSave = async () => {
    await fetch('/api/saved', {
      method: 'POST',
      body: JSON.stringify({
        id: PRODUCT_DATA.id,
        name: PRODUCT_DATA.name,
        price: PRODUCT_DATA.price,
        image: PRODUCT_DATA.images[0],
        artisan: PRODUCT_DATA.artisan
      })
    });
    // In a real app we'd use a toast notification here
    alert('Item saved to your collection!');
  };

  return (
    <main className="pt-24 pb-40 max-w-7xl mx-auto px-0 md:px-gutter fade-in-up">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Hero Gallery Section */}
        <section className="lg:w-3/5 w-full">
          <div className="relative group">
            {/* Main Large Image Container */}
            <div className="aspect-[4/5] w-full overflow-hidden bg-muted md:rounded-3xl border border-border/50">
              <img 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out" 
                src={PRODUCT_DATA.images[selectedImage]} 
                alt={PRODUCT_DATA.name}
              />
              <div className="absolute bottom-6 right-6 glass px-4 py-2 rounded-full flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                <span className="font-medium text-sm">Tap to zoom</span>
              </div>
            </div>
            {/* Thumbnails */}
            <div className="mt-6 flex gap-4 px-gutter md:px-0 overflow-x-auto hide-scrollbar">
              {PRODUCT_DATA.images.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 w-24 h-28 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${selectedImage === idx ? 'ring-2 ring-primary ring-offset-2 ring-offset-background opacity-100' : 'opacity-70 hover:opacity-100'}`}
                >
                  <img className="w-full h-full object-cover" src={img} alt={`Thumbnail ${idx}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Details Section */}
        <section className="lg:w-2/5 w-full px-gutter md:px-0 mt-8 lg:mt-0">
          <div className="sticky top-32">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block bg-accent text-accent-foreground px-4 py-1.5 rounded-full font-semibold text-xs tracking-wider uppercase">
                Artisanal Series
              </span>
              <button onClick={handleSave} className="text-muted-foreground hover:text-red-500 transition-colors active:scale-90">
                <span className="material-symbols-outlined text-[28px]">favorite</span>
              </button>
            </div>
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              {PRODUCT_DATA.name}
            </h2>
            <p className="font-body text-2xl text-foreground font-light mb-8 pb-8 border-b border-border">
              ${PRODUCT_DATA.price.toFixed(2)}
            </p>

            <div className="space-y-10">
              {/* Color Selector */}
              <div>
                <p className="text-sm font-semibold mb-4 uppercase tracking-widest text-muted-foreground">Color - {PRODUCT_DATA.colors[selectedColor].name}</p>
                <div className="flex gap-4">
                  {PRODUCT_DATA.colors.map((color, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setSelectedColor(idx)}
                      className={`w-12 h-12 rounded-full p-1 transition-all active:scale-90 ${selectedColor === idx ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : 'hover:scale-105'}`}
                    >
                      <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: color.hex }}></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Size</p>
                  <button className="text-primary text-sm font-medium hover:underline">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {PRODUCT_DATA.sizes.map((size, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setSelectedSize(idx)}
                      className={`py-3 px-4 rounded-xl font-medium transition-all active:scale-95 border ${selectedSize === idx ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-muted-foreground hover:border-primary hover:text-primary'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="pt-8 border-t border-border">
                <p className="text-sm font-semibold mb-4 uppercase tracking-widest text-muted-foreground">Description</p>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {PRODUCT_DATA.description}
                </p>
                <ul className="mt-8 space-y-4">
                  <li className="flex items-center gap-4 text-foreground">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-light">100% Sustainably sourced local clay</span>
                  </li>
                  <li className="flex items-center gap-4 text-foreground">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-light">Dishwasher and microwave safe</span>
                  </li>
                  <li className="flex items-center gap-4 text-foreground">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-light">Signature of the artisan on the base</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-gutter h-24 flex items-center justify-between gap-6">
          <div className="hidden md:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Total Price</p>
            <p className="font-headline text-2xl font-bold text-foreground">${(PRODUCT_DATA.price * quantity).toFixed(2)}</p>
          </div>
          <div className="flex-grow flex items-center gap-4">
            <div className="flex items-center bg-surface border border-border rounded-full h-14 px-2">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-grow h-14 btn-primary flex items-center justify-center gap-3 text-lg"
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
