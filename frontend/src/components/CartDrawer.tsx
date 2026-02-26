import { useCart } from '../hooks/useCart';
import { useNavigate } from '@tanstack/react-router';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

  const handleCheckout = () => {
    onClose();
    navigate({ to: '/checkout' });
  };

  const handleShopNow = () => {
    onClose();
    navigate({ to: '/catalog', search: { category: '', q: '' } });
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className="fixed right-0 top-0 h-full w-full max-w-md z-50 bg-ivory-100 shadow-luxury-lg flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-roseGold-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-burgundy-500" />
            <h2 className="font-serif text-xl font-semibold text-burgundy-500">
              Your Cart
              {totalItems > 0 && (
                <span className="ml-2 font-sans text-sm font-normal text-muted-foreground">
                  ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-foreground/60 hover:text-burgundy-500">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="h-16 w-16 text-roseGold-300" />
            <p className="font-serif text-lg text-foreground/60">Your cart is empty</p>
            <p className="font-sans text-sm text-muted-foreground">
              Discover our exquisite collection of fragrances.
            </p>
            <Button
              onClick={handleShopNow}
              className="mt-2 bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans tracking-widest uppercase text-xs px-8 py-2 rounded-none"
            >
              Shop Now
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="flex flex-col gap-5">
                {items.map((item) => (
                  <div key={item.perfume.id.toString()} className="flex gap-4">
                    <div className="w-20 h-20 shrink-0 bg-ivory-200 rounded-sm overflow-hidden">
                      <img
                        src={item.perfume.image.getDirectURL()}
                        alt={item.perfume.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-medium text-foreground truncate">
                        {item.perfume.name}
                      </p>
                      <p className="font-sans text-xs text-muted-foreground mt-0.5">
                        {item.perfume.brand}
                      </p>
                      <p className="font-sans text-sm font-semibold text-burgundy-500 mt-1">
                        {formatPrice(Number(item.perfume.price) * item.quantity)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.perfume.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center border border-roseGold-300 text-foreground/60 hover:text-burgundy-500 hover:border-burgundy-300 transition-colors rounded-sm"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-sans text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.perfume.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center border border-roseGold-300 text-foreground/60 hover:text-burgundy-500 hover:border-burgundy-300 transition-colors rounded-sm"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.perfume.id)}
                          className="ml-auto text-foreground/40 hover:text-destructive transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-roseGold-200 bg-ivory-50">
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-sm text-muted-foreground uppercase tracking-widest">Subtotal</span>
                <span className="font-serif text-xl font-semibold text-burgundy-500">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="font-sans text-xs text-muted-foreground mb-4">
                Shipping and taxes calculated at checkout.
              </p>
              <Button
                onClick={handleCheckout}
                className="w-full bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans tracking-widest uppercase text-xs py-3 rounded-none h-auto"
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
