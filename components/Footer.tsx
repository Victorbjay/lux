import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-32 md:pb-16 px-gutter fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-headline text-2xl font-bold text-foreground mb-4">Local Luxe</h2>
          <p className="font-body text-muted-foreground max-w-sm leading-relaxed">
            Empowering local artisans by bringing their unique, handcrafted creations to a global stage. Sustainability and craftsmanship at our core.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4 uppercase tracking-wider text-sm">Shop</h3>
          <ul className="space-y-3">
            <li><Link href="/shop" className="font-body text-muted-foreground hover:text-primary transition-colors">The Collection</Link></li>
            <li><Link href="/artisans" className="font-body text-muted-foreground hover:text-primary transition-colors">Meet the Artisans</Link></li>
            <li><Link href="/shop" className="font-body text-muted-foreground hover:text-primary transition-colors">Home Decor</Link></li>
            <li><Link href="/shop" className="font-body text-muted-foreground hover:text-primary transition-colors">Jewelry</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4 uppercase tracking-wider text-sm">About</h3>
          <ul className="space-y-3">
            <li><Link href="/about" className="font-body text-muted-foreground hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link href="/about" className="font-body text-muted-foreground hover:text-primary transition-colors">Ethical Sourcing</Link></li>
            <li><Link href="/about" className="font-body text-muted-foreground hover:text-primary transition-colors">Sustainability</Link></li>
            <li><a href="#" className="font-body text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">© 2026 Local Luxe. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
