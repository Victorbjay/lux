export default function AboutPage() {
  return (
    <main className="fade-in-up pb-32">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-muted">
          <img src="/about_hero.png" alt="Artisan workspace" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-gutter max-w-4xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-6">Our <span className="italic text-primary">Story</span></h1>
          <p className="font-body text-xl text-white/90 font-light">
            We believe that the objects we bring into our homes should have a soul.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-gutter py-24 space-y-32">
        {/* Ethical Sourcing */}
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Chapter 01</span>
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-foreground mb-6">Ethical Sourcing</h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              Every material used by our artisans is traced back to its origin. From sustainably mined silver to organic, pesticide-free cotton, we ensure that our impact on the earth is as minimal as possible. Transparency is the fabric of our operation.
            </p>
          </div>
          <div className="md:w-1/2 aspect-[4/5] rounded-[2rem] overflow-hidden bg-muted border border-border shadow-xl group">
            <img src="/sourcing.png" alt="Sourcing materials" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        {/* Sustainability */}
        <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
          <div className="md:w-1/2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Chapter 02</span>
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-foreground mb-6">Sustainability</h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              We operate on a zero-waste philosophy. Packaging is 100% biodegradable, and our shipping is entirely carbon-neutral. We don&apos;t just want to create beautiful things; we want to preserve the beautiful world they exist in.
            </p>
          </div>
          <div className="md:w-1/2 aspect-[4/5] rounded-[2rem] overflow-hidden bg-muted border border-border shadow-xl group">
            <img src="/sustainability.png" alt="Sustainability" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </section>
    </main>
  );
}
