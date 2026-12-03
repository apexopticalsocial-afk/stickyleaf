import { useEffect, useRef } from 'react';
import { CATEGORY_FILTERS, PRODUCTS, Product, ProductCategory } from '../data/products';
import { SafeImage } from './SafeImage';

interface CatalogViewProps {
  activeCategory: 'all' | ProductCategory;
  searchQuery: string;
  shouldFocusSearch: boolean;
  onSearchFocused: () => void;
  onCategoryChange: (category: 'all' | ProductCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogView({
  activeCategory,
  searchQuery,
  shouldFocusSearch,
  onSearchFocused,
  onCategoryChange,
  onSearchChange,
  onSelectProduct,
  onQuickAdd,
}: CatalogViewProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shouldFocusSearch && searchRef.current) {
      searchRef.current.focus();
      onSearchFocused();
    }
  }, [shouldFocusSearch, onSearchFocused]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery) ||
      product.badgeText.toLowerCase().includes(normalizedQuery) ||
      product.potencyLine.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const badgeStyle = (variant: Product['badgeVariant']) => {
    switch (variant) {
      case 'primary':
        return 'bg-primary text-on-primary';
      case 'secondary':
        return 'bg-secondary text-on-secondary';
      case 'tertiary':
        return 'bg-tertiary-container text-on-tertiary-container';
      default:
        return 'bg-surface-variant text-on-surface-variant';
    }
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-8 flex flex-col gap-5 md:gap-8">
      {/* Page Header & Search */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 md:border-b-2 md:border-outline md:pb-6">
        <div className="flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-mono-sm text-tertiary uppercase tracking-wider">
            <span className="hidden md:inline">Full Dispensary &amp; Street Menu</span>
            <span className="md:hidden">Full Menu</span>
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            The Stash Catalog
          </h1>
        </div>

        <label className="w-full md:w-80">
          <div className="relative flex items-center">
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant">
              search
            </span>
            <input
              ref={searchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search strains, gummies, hoodies..."
              aria-label="Search catalog"
              className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded pl-11 pr-4 py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
            />
          </div>
        </label>
      </section>

      {/* Category Filter Chips */}
      <section aria-label="Category filters" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:gap-2.5 overflow-x-auto md:flex-wrap pb-1 md:pb-0 w-full md:w-auto">
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(filter.id)}
                className={`shrink-0 inline-flex items-center gap-2 border-2 rounded-full px-3.5 py-1.5 md:px-4 md:py-2 font-label text-label-md uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-tertiary text-on-tertiary border-on-tertiary'
                    : 'bg-surface-container-high text-on-surface border-outline hover:border-tertiary'
                }`}
              >
                <span className="hidden md:inline">{filter.desktopLabel}</span>
                <span className="md:hidden">{filter.mobileLabel}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          SHOWING {filteredProducts.length} {filteredProducts.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </section>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <section className="bg-surface-container-low border-2 border-outline rounded-md p-8 text-center flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-display-md text-tertiary" aria-hidden="true">
            search_off
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm text-on-surface uppercase">No Drops Found</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Try clearing your search or switching stash categories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onSearchChange('');
            }}
            className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-5 py-2.5 font-label text-label-md uppercase tracking-wider cursor-pointer"
          >
            Reset Filters
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 items-stretch">
          {filteredProducts.map((product) => {
            const potencyColorClass =
              product.potencyColor === 'tertiary'
                ? 'text-tertiary'
                : product.potencyColor === 'secondary-container'
                  ? 'text-secondary-container'
                  : 'text-on-surface-variant';

            return (
              <article
                key={product.id}
                className="h-full bg-surface-container-low border-2 border-outline rounded md:rounded-md p-3 md:p-4 flex flex-col justify-between gap-2.5 md:gap-4 hover:border-tertiary transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-2 md:gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="block w-full h-28 md:h-44 rounded border border-outline-variant overflow-hidden bg-surface-container-lowest cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-surface-enter"
                    />
                  </button>

                  <header className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="text-left font-title text-title-md text-on-surface hover:text-tertiary transition-colors cursor-pointer"
                      >
                        <span className="hidden md:inline">{product.name}</span>
                        <span className="md:hidden">{product.mobileName || product.name}</span>
                      </button>
                      <p className={`hidden md:block font-mono text-mono-sm tabular-nums ${potencyColorClass}`}>
                        {product.potencyLine}
                      </p>
                      <span className={`md:hidden block font-mono text-mono-sm tabular-nums ${potencyColorClass}`}>
                        {product.mobileSpecLine}
                      </span>
                    </div>
                    <span
                      className={`hidden md:inline-block font-label text-label-md px-2.5 py-0.5 rounded-full uppercase shrink-0 ${badgeStyle(
                        product.badgeVariant
                      )}`}
                    >
                      {product.badgeText}
                    </span>
                  </header>

                  <p className="hidden md:block font-body text-body-md text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                </div>

                {/* Desktop Footer */}
                <footer className="hidden md:flex pt-3 border-t border-outline-variant items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {product.priceDisplay}
                  </span>
                  {product.ctaType === 'pick-grams' ? (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-3 py-1.5 font-label text-label-md uppercase hover:bg-on-tertiary-container transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Pick Grams
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="bg-primary text-on-primary border-2 border-on-surface rounded px-3 py-1.5 font-label text-label-md uppercase hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  )}
                </footer>

                {/* Mobile Full-Width CTA */}
                <div className="md:hidden">
                  {product.ctaType === 'pick-grams' ? (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="w-full text-center bg-tertiary text-on-tertiary border border-on-tertiary rounded py-2 font-label text-label-md uppercase cursor-pointer"
                    >
                      Pick Grams
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="w-full text-center bg-primary text-on-primary border border-on-surface rounded py-2 font-label text-label-md uppercase cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
