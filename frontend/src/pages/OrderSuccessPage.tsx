import { useParams, useNavigate } from '@tanstack/react-router';
import { CheckCircle, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function OrderSuccessPage() {
  const { orderId } = useParams({ from: '/order-success/$orderId' });
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-roseGold-100 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-burgundy-500" />
          </div>
        </div>

        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-3">
          Order Confirmed!
        </h1>
        <p className="font-sans text-base text-muted-foreground mb-8 leading-relaxed">
          Thank you for your purchase. Your exquisite fragrances are being prepared with care.
        </p>

        {/* Order ID */}
        <div className="bg-card border border-roseGold-200 rounded-sm p-6 mb-8 shadow-xs">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
            Order Reference
          </p>
          <p className="font-serif text-2xl font-semibold text-burgundy-500">
            #{orderId}
          </p>
          <Separator className="my-4 bg-roseGold-200" />
          <p className="font-sans text-sm text-muted-foreground">
            A confirmation will be sent to your email address. Please keep your order reference for tracking purposes.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => navigate({ to: '/' })}
            variant="outline"
            className="border-burgundy-500 text-burgundy-500 hover:bg-burgundy-500 hover:text-ivory-100 font-sans text-xs tracking-widest uppercase px-8 py-3 h-auto rounded-none flex items-center gap-2"
          >
            Return Home
          </Button>
          <Button
            onClick={() => navigate({ to: '/catalog', search: { category: '', q: '' } })}
            className="bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-[0.2em] uppercase px-8 py-3 h-auto rounded-none flex items-center gap-2 group"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue Shopping
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </main>
  );
}
