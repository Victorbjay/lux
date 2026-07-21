"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, total, itemCount } = useCart();

  return (
    <main className="pt-24 pb-40 px-gutter max-w-7xl mx-auto fade-in-up">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-12 border-b border-border pb-6">
        Your Collection
        <span className="text-lg font-body text-muted-foreground ml-4 font-normal tracking-normal">{itemCount} {itemCount === 1 ? 'Item' : 'Items'}</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Section */}
        <section className="lg:col-span-7">
          <div className="space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-24 bg-muted/50 rounded-3xl border border-dashed border-border">
                <p className="font-body text-xl text-muted-foreground mb-8">Your collection is empty.</p>
                <Link href="/" className="btn-primary">
                  Discover Artisans
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-6 bg-surface p-4 rounded-2xl shadow-sm border border-border/60 hover:shadow-md transition-shadow">
                  <div className="w-28 h-32 md:w-40 md:h-40 flex-shrink-0 overflow-hidden rounded-xl bg-muted">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-headline text-xl font-bold text-foreground mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground font-light">by {item.artisan}</p>
                      </div>
                      <span className="font-bold text-lg text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-full bg-surface shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 w-10 h-10 flex justify-center items-center text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="px-2 font-medium w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 w-10 h-10 flex justify-center items-center text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-medium text-muted-foreground hover:text-red-500 flex items-center gap-1 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Shipping Notice */}
          <div className="mt-12 p-6 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-4 text-green-700 dark:text-green-400">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
            <p className="text-sm font-medium">Your order qualifies for carbon-neutral shipping at no extra cost.</p>
          </div>
        </section>

        {/* Checkout Section */}
        <aside className="lg:col-span-5">
          <div className="glass p-8 rounded-3xl sticky top-24 border border-border shadow-lg">
            <h2 className="font-headline text-2xl font-bold text-foreground mb-8">Secure Checkout</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide text-muted-foreground uppercase">Email Address</label>
                <input 
                  className="w-full bg-surface border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 font-body transition-all" 
                  placeholder="evelyn.moore@example.com" 
                  type="email" 
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide text-muted-foreground uppercase">Payment Details</label>
                <div className="border border-border rounded-xl bg-surface flex flex-col overflow-hidden focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                  <div className="flex items-center justify-between border-b border-border p-4">
                    <input className="bg-transparent border-none focus:ring-0 w-full font-body p-0 outline-none" placeholder="Card number" type="text" />
                    <span className="material-symbols-outlined text-muted-foreground">credit_card</span>
                  </div>
                  <div className="grid grid-cols-2">
                    <input className="bg-transparent border-none focus:ring-0 font-body p-4 outline-none border-r border-border" placeholder="MM / YY" type="text" />
                    <input className="bg-transparent border-none focus:ring-0 font-body p-4 outline-none" placeholder="CVC" type="text" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide text-muted-foreground uppercase">Full Name on Card</label>
                <input 
                  className="w-full bg-surface border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-xl p-4 font-body transition-all" 
                  placeholder="Evelyn Moore" 
                  type="text" 
                />
              </div>

              {/* Summary */}
              <div className="pt-8 mt-8 border-t border-border space-y-4">
                <div className="flex justify-between font-body text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-muted-foreground">
                  <span>Shipping</span>
                  <span className="font-semibold text-foreground">Complimentary</span>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-border/50">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="font-headline text-3xl font-bold text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                className="w-full btn-primary py-4 rounded-xl mt-8 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={cart.length === 0}
              >
                <span className="material-symbols-outlined">lock</span>
                Pay Securely
              </button>
              <p className="text-center text-xs text-muted-foreground mt-4 font-medium flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[14px]">shield</span> Encrypted 256-bit SSL transaction
              </p>
            </form>
          </div>
        </aside>
      </div>
    </main>
  );
}
