import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';

interface FilterSidebarProps {
  categories: string[];
  brands: string[];
  selectedCategories: string[];
  selectedBrands: string[];
  priceRange: [number, number];
  maxPrice: number;
  onCategoryChange: (category: string, checked: boolean) => void;
  onBrandChange: (brand: string, checked: boolean) => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onClearFilters: () => void;
}

export default function FilterSidebar({
  categories,
  brands,
  selectedCategories,
  selectedBrands,
  priceRange,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onPriceRangeChange,
  onClearFilters,
}: FilterSidebarProps) {
  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(cents / 100);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < maxPrice;

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-lg font-semibold text-foreground">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="font-sans text-xs text-burgundy-500 hover:text-burgundy-400 uppercase tracking-widest underline underline-offset-2"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-2.5">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center gap-2.5">
              <Checkbox
                id={`cat-${cat}`}
                checked={selectedCategories.includes(cat)}
                onCheckedChange={(checked) => onCategoryChange(cat, !!checked)}
                className="border-roseGold-300 data-[state=checked]:bg-burgundy-500 data-[state=checked]:border-burgundy-500"
              />
              <Label
                htmlFor={`cat-${cat}`}
                className="font-sans text-sm text-foreground/80 capitalize cursor-pointer"
              >
                {cat}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="mb-6 bg-roseGold-200" />

      {/* Brand */}
      <div className="mb-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Brand
        </h3>
        <div className="flex flex-col gap-2.5">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center gap-2.5">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={(checked) => onBrandChange(brand, !!checked)}
                className="border-roseGold-300 data-[state=checked]:bg-burgundy-500 data-[state=checked]:border-burgundy-500"
              />
              <Label
                htmlFor={`brand-${brand}`}
                className="font-sans text-sm text-foreground/80 cursor-pointer"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="mb-6 bg-roseGold-200" />

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Price Range
        </h3>
        <Slider
          min={0}
          max={maxPrice}
          step={500}
          value={[priceRange[0], priceRange[1]]}
          onValueChange={(val) => onPriceRangeChange([val[0], val[1]])}
          className="mb-3"
        />
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs text-muted-foreground">{formatPrice(priceRange[0])}</span>
          <span className="font-sans text-xs text-muted-foreground">{formatPrice(priceRange[1])}</span>
        </div>
      </div>
    </aside>
  );
}
