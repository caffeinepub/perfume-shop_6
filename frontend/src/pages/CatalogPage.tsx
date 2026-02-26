import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useListPerfumes } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useSearch } from '@tanstack/react-router';

export default function CatalogPage() {
  const searchParams = useSearch({ from: '/catalog' });
  const initialCategory = (searchParams as Record<string, string>)?.category ?? '';
  const initialQ = (searchParams as Record<string, string>)?.q ?? '';

  const [searchQuery, setSearchQuery] = useState<string>(initialQ);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { data: allPerfumes = [], isLoading } = useListPerfumes();

  const categories = useMemo(
    () => [...new Set(allPerfumes.map((p) => p.category))].sort(),
    [allPerfumes]
  );
  const brands = useMemo(
    () => [...new Set(allPerfumes.map((p) => p.brand))].sort(),
    [allPerfumes]
  );
  const maxPrice = useMemo(
    () => Math.max(...allPerfumes.map((p) => Number(p.price)), 100000),
    [allPerfumes]
  );

  const filteredPerfumes = useMemo(() => {
    return allPerfumes.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesBrand =
        selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchesPrice =
        Number(p.price) >= priceRange[0] && Number(p.price) <= priceRange[1];
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
  }, [allPerfumes, searchQuery, selectedCategories, selectedBrands, priceRange]);

  const handleCategoryChange = (cat: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, cat] : prev.filter((c) => c !== cat)
    );
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    setSelectedBrands((prev) =>
      checked ? [...prev, brand] : prev.filter((b) => b !== brand)
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setSearchQuery('');
  };

  const effectiveMaxPrice = maxPrice || 100000;

  const filterSidebarProps = {
    categories,
    brands,
    selectedCategories,
    selectedBrands,
    priceRange: priceRange[1] === 100000 ? ([0, effectiveMaxPrice] as [number, number]) : priceRange,
    maxPrice: effectiveMaxPrice,
    onCategoryChange: handleCategoryChange,
    onBrandChange: handleBrandChange,
    onPriceRangeChange: setPriceRange,
    onClearFilters: handleClearFilters,
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-ivory-200/60 border-b border-roseGold-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-roseGold-400 mb-2">
            Our Collection
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
            All Fragrances
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter Bar */}
        <div className="flex items-center gap-3 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or brand..."
              className="w-full pl-9 pr-9 py-2.5 text-sm border border-roseGold-300 bg-ivory-50 focus:outline-none focus:ring-1 focus:ring-burgundy-300 font-sans rounded-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile filter toggle */}
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="md:hidden border-roseGold-300 text-foreground/70 font-sans text-xs uppercase tracking-widest rounded-none flex items-center gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-ivory-100 w-72 p-6">
              <SheetHeader className="mb-6">
                <SheetTitle className="font-serif text-xl text-foreground">Filters</SheetTitle>
              </SheetHeader>
              <FilterSidebar {...filterSidebarProps} />
            </SheetContent>
          </Sheet>

          <p className="hidden md:block font-sans text-sm text-muted-foreground ml-auto">
            {filteredPerfumes.length} {filteredPerfumes.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden md:block w-56 shrink-0">
            <FilterSidebar {...filterSidebarProps} />
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex flex-col gap-3">
                    <Skeleton className="aspect-square w-full rounded-sm" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : filteredPerfumes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
                <Search className="h-12 w-12 text-roseGold-300" />
                <h3 className="font-serif text-xl text-foreground/60">No fragrances found</h3>
                <p className="font-sans text-sm text-muted-foreground max-w-xs">
                  Try adjusting your search or filters to discover more scents.
                </p>
                <Button
                  onClick={handleClearFilters}
                  variant="outline"
                  className="border-burgundy-500 text-burgundy-500 hover:bg-burgundy-500 hover:text-ivory-100 font-sans text-xs tracking-widest uppercase px-6 py-2 h-auto rounded-none mt-2"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <p className="md:hidden font-sans text-sm text-muted-foreground mb-4">
                  {filteredPerfumes.length} {filteredPerfumes.length === 1 ? 'product' : 'products'}
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredPerfumes.map((perfume) => (
                    <ProductCard key={perfume.id.toString()} perfume={perfume} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
