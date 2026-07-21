export default function ArtisansPage() {
  const artisans = [
    { name: "Elara Vance", craft: "Ceramics", location: "Portland, OR", image: "/artisan_elara.png", quote: "My work is a dialogue between the earth and the wheel." },
    { name: "Marcus Thorne", craft: "Metalsmithing", location: "Austin, TX", image: "/artisan_marcus.png", quote: "Finding beauty in the raw, unpolished form." },
    { name: "Sustainable Loom", craft: "Textiles", location: "Asheville, NC", image: "/artisan_loom.png", quote: "Weaving stories through organic, locally sourced threads." },
    { name: "Artisan Print Shop", craft: "Printmaking", location: "Brooklyn, NY", image: "/artisan_print.png", quote: "Capturing the fleeting moments of urban life." },
    { name: "Elena Rostova", craft: "Glassblowing", location: "Seattle, WA", image: "/artisan_elena.png", quote: "Molding light and heat into tangible emotion." },
  ];

  return (
    <main className="pt-24 pb-32 max-w-7xl mx-auto px-gutter fade-in-up">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-foreground mb-6">Meet the <span className="text-primary italic">Creators</span></h1>
        <p className="font-body text-xl text-muted-foreground leading-relaxed">
          The heart of Local Luxe lies in the hands of our master artisans. Discover the stories, passion, and meticulous processes behind every piece in our collection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artisans.map((artisan, idx) => (
          <div tabIndex={0} key={idx} className={`relative group overflow-hidden rounded-3xl bg-muted ${idx === 0 || idx === 3 ? 'md:col-span-2 lg:col-span-2 aspect-[2/1]' : 'aspect-square'} border border-border shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}>
            {/* Fallback color if image is missing */}
            <div className="absolute inset-0 bg-surface-variant"></div>
            <img src={artisan.image} alt={artisan.name} className="relative z-10 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus:scale-105" />
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-500"></div>
            
            <div className="absolute bottom-0 left-0 z-30 p-8 w-full transform translate-y-4 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-500">
              <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-widest rounded-full mb-3 border border-primary/50">
                {artisan.craft} • {artisan.location}
              </span>
              <h2 className="font-headline text-3xl font-bold text-white mb-2">{artisan.name}</h2>
              <p className="font-body text-white/80 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                &quot;{artisan.quote}&quot;
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
