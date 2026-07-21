import ProductCard from "@/components/ProductCard";

const ALL_PRODUCTS = [
  { id: "1", name: "Hand-Thrown Terra Vase", price: 85.00, artisan: "Elara Vance", description: "Sustainable clay, local glaze.", image: "/terra_vase.png" },
  { id: "2", name: "Eclipse Gold Hoops", price: 120.00, artisan: "Marcus Thorne", description: "Recycled 14k gold-filled.", image: "/gold_hoops.png" },
  { id: "3", name: "Woven Linen Tunic", price: 145.00, artisan: "Sustainable Loom", description: "Hand-loomed organic linen.", image: "/linen_tunic.png" },
  { id: "4", name: "Canyon Series I", price: 210.00, artisan: "Artisan Print Shop", description: "Original charcoal & ink.", image: "/canyon_print.png" },
  { id: "5", name: "Hand-Thrown Terra Cotta Vessel", price: 245.00, artisan: "Local Studio", description: "Reclaimed red clay.", image: "/terracotta_1.png" },
  { id: "6", name: "Oxidized Silver Ring", price: 95.00, artisan: "Marcus Thorne", description: "Textured sterling silver.", image: "/silver_ring.png" },
];

export default function ShopPage() {
  return (
    <main className="pt-24 pb-32 max-w-7xl mx-auto px-gutter fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-6">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground mb-2">The Collection</h1>
          <p className="font-body text-muted-foreground">Curated, sustainable, and handmade.</p>
        </div>
        
        <div className="mt-6 md:mt-0 flex gap-2 overflow-x-auto hide-scrollbar w-full md:w-auto">
          {["All", "Home", "Jewelry", "Clothing", "Art"].map((cat, i) => (
            <button key={i} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-surface border border-border text-foreground hover:border-primary'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {ALL_PRODUCTS.map((product, index) => (
          <ProductCard key={product.id} {...product} priority={index < 4} />
        ))}
      </div>
    </main>
  );
}
