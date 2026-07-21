import ProductCard from "@/components/ProductCard";

const FEATURED_PRODUCTS = [
  {
    id: "1",
    name: "Hand-Thrown Terra Vase",
    price: 85.00,
    artisan: "Elara Vance",
    description: "Sustainable clay, local glaze.",
    image: "/terra_vase.png"
  },
  {
    id: "2",
    name: "Eclipse Gold Hoops",
    price: 120.00,
    artisan: "Marcus Thorne",
    description: "Recycled 14k gold-filled.",
    image: "/gold_hoops.png"
  },
  {
    id: "3",
    name: "Woven Linen Tunic",
    price: 145.00,
    artisan: "Sustainable Loom",
    description: "Hand-loomed organic linen.",
    image: "/linen_tunic.png"
  },
  {
    id: "4",
    name: "Canyon Series I",
    price: 210.00,
    artisan: "Artisan Print Shop",
    description: "Original charcoal & ink.",
    image: "/canyon_print.png"
  }
];

export default function Home() {
  return (
    <div className="pt-16 w-full pb-32">
      {/* Hero Banner */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-muted">
          <img 
            alt="Discover Local Artisans" 
            className="w-full h-full object-cover scale-105" 
            src="/hero_banner.png" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        </div>
        <div className="relative z-10 px-gutter max-w-5xl text-center fade-in-up">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-white mb-6 font-bold tracking-tight">
            Discover Local <span className="text-primary italic font-normal">Artisans</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Curated collections of handmade excellence, bringing the soul of local craftsmanship into your home.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Explore the Collection
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto">
        {/* Category Chips */}
        <section className="px-gutter py-12 flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth justify-start lg:justify-center fade-in">
          {["Clothing", "Home", "Jewelry", "Art"].map((category, idx) => (
            <button key={idx} className="flex-none px-6 py-2.5 rounded-full bg-surface text-foreground font-medium border border-border shadow-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
              {category}
            </button>
          ))}
        </section>

        {/* Product Grid */}
        <section className="px-gutter py-12">
          <div className="flex justify-between items-end mb-10 border-b border-border pb-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">Featured Creations</h2>
            <a href="#" className="font-body text-sm font-medium text-primary hover:text-primary/80 transition-colors hidden md:block">View All Collections &rarr;</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="relative px-gutter py-24 mt-16 mx-gutter rounded-[2rem] overflow-hidden bg-muted flex items-center justify-center border border-border fade-in-up">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
          <div className="relative z-10 text-center max-w-2xl">
            <h2 className="font-headline text-4xl font-bold text-foreground mb-4">Join the Collective</h2>
            <p className="font-body text-lg text-muted-foreground mb-8">Receive exclusive invitations to artisan studio tours and early access to new limited collections.</p>
            <div className="flex gap-2 p-2 bg-surface rounded-full shadow-lg border border-border focus-within:ring-2 focus-within:ring-primary/50 transition-shadow">
              <input 
                className="flex-1 bg-transparent border-none px-6 py-3 focus:ring-0 outline-none font-body text-foreground" 
                placeholder="Enter your email address" 
                type="email" 
              />
              <button className="btn-primary rounded-full px-8 py-3 whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
