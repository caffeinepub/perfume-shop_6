import { useNavigate } from '@tanstack/react-router';
import { ShoppingBag } from 'lucide-react';
import { Perfume } from '../backend';
import { useCart } from '../hooks/useCart';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  perfume: Perfume;
}

export default function ProductCard({ perfume }: ProductCardProps) {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const formatPrice = (cents: bigint) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(cents) / 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(perfume, 1);
  };

  const handleCardClick = () => {
    navigate({ to: '/product/$id', params: { id: perfume.id.toString() } });
  };

  return (
    <article
      onClick={handleCardClick}
      className="group cursor-pointer bg-card rounded-sm overflow-hidden shadow-xs hover:shadow-luxury transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-ivory-200 aspect-square">
        <img
          src={perfume.image.getDirectURL()}
          alt={perfume.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        <span className="absolute top-3 left-3 bg-ivory-100/90 text-burgundy-500 font-sans text-xs uppercase tracking-widest px-2 py-1 rounded-sm">
          {perfume.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <p className="font-sans text-xs text-muted-foreground uppercase tracking-widest">
          {perfume.brand}
        </p>
        <h3 className="font-serif text-base font-medium text-foreground leading-snug line-clamp-2">
          {perfume.name}
        </h3>
        <div className="flex items-center justify-between mt-auto pt-3">
          <span className="font-serif text-lg font-semibold text-burgundy-500">
            {formatPrice(perfume.price)}
          </span>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-widest uppercase rounded-none px-3 py-2 h-auto flex items-center gap-1.5"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}
