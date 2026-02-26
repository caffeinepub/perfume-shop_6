import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { usePlaceOrder } from '../hooks/useQueries';
import { ShippingInfo, OrderItem } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

type Step = 1 | 2;

interface ShippingForm {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

const INITIAL_FORM: ShippingForm = {
  name: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<ShippingForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ShippingForm>>({});
  const placeOrder = usePlaceOrder();

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

  const validate = (): boolean => {
    const newErrors: Partial<ShippingForm> = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Valid email is required';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!form.country.trim()) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) setStep(2);
  };

  const handleConfirm = async () => {
    const shipping: ShippingInfo = { ...form };
    const orderItems: OrderItem[] = items.map((item) => ({
      perfume: item.perfume,
      quantity: BigInt(item.quantity),
    }));
    try {
      const order = await placeOrder.mutateAsync({
        items: orderItems,
        shipping,
        totalAmount: BigInt(subtotal),
      });
      clearCart();
      navigate({ to: '/order-success/$orderId', params: { orderId: order.id.toString() } });
    } catch (err) {
      console.error('Order placement failed:', err);
    }
  };

  const handleChange = (field: keyof ShippingForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const goToCatalog = () => navigate({ to: '/catalog', search: { category: '', q: '' } });

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center gap-4 px-4">
        <h2 className="font-serif text-2xl text-foreground/60">Your cart is empty</h2>
        <Button
          onClick={goToCatalog}
          className="bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-widest uppercase px-8 py-3 h-auto rounded-none"
        >
          Shop Now
        </Button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => step === 1 ? goToCatalog() : setStep(1)}
            className="flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-burgundy-500 transition-colors mb-6 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            {step === 1 ? 'Back to Cart' : 'Back to Shipping'}
          </button>

          <h1 className="font-serif text-3xl font-semibold text-foreground mb-4">Checkout</h1>

          {/* Steps */}
          <div className="flex items-center gap-3">
            {([1, 2] as Step[]).map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-sans text-xs font-semibold transition-colors ${
                  step >= s ? 'bg-burgundy-500 text-ivory-100' : 'bg-ivory-200 text-muted-foreground'
                }`}>
                  {s}
                </div>
                <span className={`font-sans text-xs uppercase tracking-widest ${
                  step >= s ? 'text-burgundy-500' : 'text-muted-foreground'
                }`}>
                  {s === 1 ? 'Shipping' : 'Review'}
                </span>
                {s < 2 && <div className="w-8 h-px bg-roseGold-200 mx-1" />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 ? (
              <div className="bg-card rounded-sm shadow-xs p-6 md:p-8">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <Label htmlFor="name" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Jane Doe"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.name ? 'border-destructive' : ''}`}
                    />
                    {errors.name && <p className="font-sans text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="email" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="jane@example.com"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.email ? 'border-destructive' : ''}`}
                    />
                    {errors.email && <p className="font-sans text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="address" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      Street Address *
                    </Label>
                    <Input
                      id="address"
                      value={form.address}
                      onChange={handleChange('address')}
                      placeholder="123 Perfume Lane"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.address ? 'border-destructive' : ''}`}
                    />
                    {errors.address && <p className="font-sans text-xs text-destructive mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <Label htmlFor="city" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      City *
                    </Label>
                    <Input
                      id="city"
                      value={form.city}
                      onChange={handleChange('city')}
                      placeholder="New York"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.city ? 'border-destructive' : ''}`}
                    />
                    {errors.city && <p className="font-sans text-xs text-destructive mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <Label htmlFor="postalCode" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      Postal Code *
                    </Label>
                    <Input
                      id="postalCode"
                      value={form.postalCode}
                      onChange={handleChange('postalCode')}
                      placeholder="10001"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.postalCode ? 'border-destructive' : ''}`}
                    />
                    {errors.postalCode && <p className="font-sans text-xs text-destructive mt-1">{errors.postalCode}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="country" className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">
                      Country *
                    </Label>
                    <Input
                      id="country"
                      value={form.country}
                      onChange={handleChange('country')}
                      placeholder="United States"
                      className={`rounded-sm border-roseGold-300 focus:ring-burgundy-300 font-sans ${errors.country ? 'border-destructive' : ''}`}
                    />
                    {errors.country && <p className="font-sans text-xs text-destructive mt-1">{errors.country}</p>}
                  </div>
                </div>

                <Button
                  onClick={handleNext}
                  className="mt-8 w-full bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-[0.2em] uppercase py-3 h-auto rounded-none flex items-center justify-center gap-2 group"
                >
                  Continue to Review
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            ) : (
              <div className="bg-card rounded-sm shadow-xs p-6 md:p-8">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
                  Order Review
                </h2>

                {/* Items */}
                <div className="flex flex-col gap-4 mb-6">
                  {items.map((item) => (
                    <div key={item.perfume.id.toString()} className="flex gap-4 items-center">
                      <div className="w-16 h-16 shrink-0 bg-ivory-200 rounded-sm overflow-hidden">
                        <img
                          src={item.perfume.image.getDirectURL()}
                          alt={item.perfume.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm font-medium text-foreground truncate">{item.perfume.name}</p>
                        <p className="font-sans text-xs text-muted-foreground">{item.perfume.brand}</p>
                        <p className="font-sans text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-sans text-sm font-semibold text-burgundy-500 shrink-0">
                        {formatPrice(Number(item.perfume.price) * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator className="mb-6 bg-roseGold-200" />

                {/* Shipping Details */}
                <div className="mb-6">
                  <h3 className="font-sans text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
                    Shipping To
                  </h3>
                  <div className="font-sans text-sm text-foreground/80 space-y-1">
                    <p className="font-medium">{form.name}</p>
                    <p>{form.email}</p>
                    <p>{form.address}</p>
                    <p>{form.city}, {form.postalCode}</p>
                    <p>{form.country}</p>
                  </div>
                </div>

                {placeOrder.isError && (
                  <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-sm">
                    <p className="font-sans text-sm text-destructive">
                      Failed to place order. Please try again.
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleConfirm}
                  disabled={placeOrder.isPending}
                  className="w-full bg-burgundy-500 hover:bg-burgundy-400 text-ivory-100 font-sans text-xs tracking-[0.2em] uppercase py-3 h-auto rounded-none flex items-center justify-center gap-2"
                >
                  {placeOrder.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Confirm Order
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-sm shadow-xs p-6 sticky top-24">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                Order Summary
              </h3>
              <div className="flex flex-col gap-3 mb-4">
                {items.map((item) => (
                  <div key={item.perfume.id.toString()} className="flex justify-between items-start gap-2">
                    <span className="font-sans text-sm text-foreground/70 flex-1 leading-snug">
                      {item.perfume.name}
                      <span className="text-muted-foreground"> ×{item.quantity}</span>
                    </span>
                    <span className="font-sans text-sm font-medium text-foreground shrink-0">
                      {formatPrice(Number(item.perfume.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="mb-4 bg-roseGold-200" />
              <div className="flex justify-between items-center">
                <span className="font-sans text-sm uppercase tracking-widest text-muted-foreground">Total</span>
                <span className="font-serif text-xl font-semibold text-burgundy-500">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
