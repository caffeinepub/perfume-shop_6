import { useNavigate } from '@tanstack/react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import ProductCard from '../components/ProductCard';
import { useListPerfumes } from '../hooks/useQueries';

const COLLECTIONS = [
  {
    name: 'Floral',
    description: 'Romantic blooms and delicate petals',
    image: '/assets/generated/product-floral-1.dim_600x600.png',
    color: 'from-pink-100/60 to-roseGold-100/40',
  },
  {
    name: 'Woody',
    description: 'Earthy depths and warm timber',
    image: '/assets/generated/product-woody-1.dim_600x600.png',
    color: 'from-amber-100/60 to-orange-100/40',
  },
  {
    name: 'Fresh',
    description: 'Crisp air and aquatic clarity',
    image: '/assets/generated/product-fresh-1.dim_600x600.png',
    color: 'from-sky-100/60 to-teal-100/40',
  },
  {
    name: 'Oriental',
    description: 'Exotic spices and rich resins',
    image: '/assets/generated/product-oriental-1.dim_600x600.png',
    color: 'from-red-100/60 to-orange-100/40',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { data: perfumes, isLoading } = useListPerfumes();

  const bestSellers = perfumes?.slice(0, 4) ?? [];

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: '480px' }}>
        <img
          src="/assets/generated/hero-banner.dim_1400x600.png"
          alt="SYDU SCENTS — Luxury Fragrances"
          className="w-full h-full object-cover absolute inset-0"
          style={{ minHeight: '480px' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-burgundy-700/70 via-burgundy-600/40 to-transparent" />
        <div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
          style={{ minHeight: '480px' }}
        >
          <div className="max-w-xl py-20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-roseGold-300" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-roseGold-300 font-medium">
                New Collection 2026
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-ivory-100 leading-tight mb-5">
              The Art of<br />
              <em className="italic text-roseGold-300">Scent</em>
            </h1>
            <p className="font-sans text-base md:text-lg text-ivory-200/80 mb-8 leading-relaxed">
              Discover our curated collection of luxury fragrances — each bottle a masterpiece, each scent a journey.
            </p>
            <Button
              onClick={() => navigate({ to: '/catalog', search: { category: '', q: '' } })}
              className="bg-ivory-100 hover:bg-ivory-200 text-burgundy-500 font-sans text-xs tracking-[0.2em] uppercase px-8 py-3 h-auto rounded-none flex items-center gap-2 group"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 md:py-20 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-roseGold-400 mb-3">
              Explore by Mood
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
              Featured Collections
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {COLLECTIONS.map((col) => (
              <button
                key={col.name}
                onClick={() =>
                  navigate({
                    to: '/catalog',
                    search: { category: col.name.toLowerCase(), q: '' },
                  })
                }
                className="group relative overflow-hidden rounded-sm aspect-[3/4] bg-ivory-200 hover:shadow-luxury transition-all duration-300 text-left"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${col.color} from-burgundy-600/60 to-transparent`} />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-lg font-semibold text-ivory-100">{col.name}</h3>
                  <p className="font-sans text-xs text-ivory-200/80 mt-1 leading-snug">{col.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 md:py-20 bg-ivory-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.3em] text-roseGold-400 mb-3">
                Most Loved
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                Best Sellers
              </h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate({ to: '/catalog', search: { category: '', q: '' } })}
              className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-burgundy-500 hover:text-burgundy-400 group"
            >
              View All
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <Skeleton className="aspect-square w-full rounded-sm" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {bestSellers.map((perfume) => (
                <ProductCard key={perfume.id.toString()} perfume={perfume} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Button
              onClick={() => navigate({ to: '/catalog', search: { category: '', q: '' } })}
              variant="outline"
              className="border-burgundy-500 text-burgundy-500 hover:bg-burgundy-500 hover:text-ivory-100 font-sans text-xs tracking-widest uppercase px-8 py-3 h-auto rounded-none"
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="py-16 bg-burgundy-500 text-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { title: 'Artisan Crafted', desc: 'Each fragrance is composed by master perfumers using the finest ingredients.' },
              { title: 'Free Shipping', desc: 'Complimentary shipping on all orders over $75 within the continental US.' },
              { title: 'Luxury Packaging', desc: 'Every order arrives in our signature gift box, ready to delight.' },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-3">
                <h3 className="font-serif text-xl font-semibold text-roseGold-300">{item.title}</h3>
                <p className="font-sans text-sm text-ivory-200/70 leading-relaxed max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
