import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from '@/components/ui/button';
import CartDrawer from './CartDrawer';

export default function Navigation() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: '/catalog', search: { q: searchQuery.trim(), category: '' } });
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/catalog' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-ivory-100 border-b border-roseGold-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/assets/generated/logo.dim_200x200.png"
                alt="SYDU SCENTS"
                className="h-10 w-10 object-contain rounded-full"
              />
              <span className="font-serif text-xl md:text-2xl font-semibold text-burgundy-500 tracking-wide group-hover:text-burgundy-400 transition-colors">
                SYDU SCENTS
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-sans text-sm font-medium text-foreground/70 hover:text-burgundy-500 transition-colors tracking-widest uppercase"
                  activeProps={{ className: 'text-burgundy-500' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative">
                {searchOpen ? (
                  <form onSubmit={handleSearch} className="flex items-center">
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search perfumes..."
                      className="w-48 md:w-64 px-3 py-1.5 text-sm border border-roseGold-300 rounded-sm bg-ivory-50 focus:outline-none focus:ring-1 focus:ring-burgundy-300 font-sans"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="ml-1 text-foreground/60 hover:text-burgundy-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </form>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSearchOpen(true)}
                    className="text-foreground/60 hover:text-burgundy-500"
                    aria-label="Search"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                )}
              </div>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCartOpen(true)}
                className="relative text-foreground/60 hover:text-burgundy-500"
                aria-label="Shopping cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-burgundy-500 text-ivory-100 text-xs font-sans font-semibold rounded-full h-5 w-5 flex items-center justify-center leading-none">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Button>

              {/* Mobile hamburger */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground/60 hover:text-burgundy-500"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <nav className="md:hidden border-t border-roseGold-200 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-sans text-sm font-medium text-foreground/70 hover:text-burgundy-500 transition-colors tracking-widest uppercase px-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
