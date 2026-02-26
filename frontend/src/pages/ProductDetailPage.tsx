import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, ShoppingBag, Minus, Plus } from 'lucide-react';
import { useListPerfumes } from '../hooks/useQueries';
import { useCart } from '../hooks/useCart';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function ProductDetailPage() {
  const { id } = useParams({ from: '/product/$id' });
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: perfumes = [], isLoading } = useListPerfumes();
  const perfume = perfumes.find((p) => p.id.toString() === id);

  const formatPrice = (cents: bigint) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(cents) / 100);

  const handleAddToCart = () => {
    if (!perfume) return;
    addItem(perfume, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const goToCatalog = () => navigate({ to: '/catalog', search: { category: '', q: '' } });

  if (isLoading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square w-full rounded-sm" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </main>
    );
  }

  if (!perfume) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="font-serif text-2xl text-foreground/60 mb-4">Fragrance not found</h2>
        <Button
          onClick={goToCatalog}
          className="bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-widest uppercase px-8 py-3 h-auto rounded-none"
        >
          Back to Collection
        </Button>
      </main>
    );
  }

  return (
    <main className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Back */}
        <button
          onClick={goToCatalog}
          className="flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-burgundy-500 transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-ivory-200 rounded-sm overflow-hidden shadow-luxury">
              <img
                src={perfume.image.getDirectURL()}
                alt={perfume.name}
                className="w-full h-full object-cover"
              />
            </div>
            <Badge className="absolute top-4 left-4 bg-ivory-100/90 text-burgundy-500 border-0 font-sans text-xs uppercase tracking-widest rounded-sm">
              {perfume.category}
            </Badge>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-roseGold-400 mb-2">
              {perfume.brand}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-tight">
              {perfume.name}
            </h1>
            <p className="font-serif text-3xl font-semibold text-burgundy-500 mb-6">
              {formatPrice(perfume.price)}
            </p>

            <p className="font-sans text-sm text-foreground/70 leading-relaxed mb-6">
              {perfume.description}
            </p>

            <Separator className="mb-6 bg-roseGold-200" />

            {/* Fragrance Notes */}
            <div className="mb-6 space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                Fragrance Notes
              </h3>
              {perfume.topNotes.length > 0 && (
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-roseGold-400 mb-1.5">Top Notes</p>
                  <div className="flex flex-wrap gap-2">
                    {perfume.topNotes.map((note) => (
                      <span key={note} className="font-sans text-xs bg-ivory-200 text-foreground/70 px-3 py-1 rounded-full border border-roseGold-200">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {perfume.middleNotes.length > 0 && (
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-roseGold-400 mb-1.5">Heart Notes</p>
                  <div className="flex flex-wrap gap-2">
                    {perfume.middleNotes.map((note) => (
                      <span key={note} className="font-sans text-xs bg-ivory-200 text-foreground/70 px-3 py-1 rounded-full border border-roseGold-200">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {perfume.baseNotes.length > 0 && (
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-roseGold-400 mb-1.5">Base Notes</p>
                  <div className="flex flex-wrap gap-2">
                    {perfume.baseNotes.map((note) => (
                      <span key={note} className="font-sans text-xs bg-ivory-200 text-foreground/70 px-3 py-1 rounded-full border border-roseGold-200">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Separator className="mb-6 bg-roseGold-200" />

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-roseGold-300 rounded-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-foreground/60 hover:text-burgundy-500 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-sans text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-foreground/60 hover:text-burgundy-500 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                className={`flex-1 font-sans text-xs tracking-[0.2em] uppercase py-3 h-auto rounded-none flex items-center justify-center gap-2 transition-all ${
                  added
                    ? 'bg-roseGold-400 hover:bg-roseGold-400 text-ivory-100'
                    : 'bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </Button>
            </div>

            <p className="font-sans text-xs text-muted-foreground">
              {Number(perfume.stock) > 0
                ? `${Number(perfume.stock)} in stock`
                : 'Out of stock'}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
