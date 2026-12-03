import { ProductCategory } from '../data/products';

export type ViewName = 'home' | 'catalog' | 'product' | 'checkout';

interface PromoTickerProps {
  visible: boolean;
}

export function PromoTicker({ visible }: PromoTickerProps) {
  if (!visible) return null;
  return (
    <div className="bg-tertiary text-on-tertiary border-b-2 border-on-tertiary py-1.5 md:py-2 px-4 md:px-gutter-lg">
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between gap-4 font-mono text-mono-sm uppercase tracking-wider">
        <span>FREE EXPRESS DROP OVER $75</span>
        <span aria-hidden="true">•</span>
        <span>SMALL-BATCH INDOOR FLOWER BY THE GRAM</span>
        <span aria-hidden="true">•</span>
        <span>LAB TESTED • 21+ VERIFIED</span>
      </div>
      <div className="md:hidden text-center">
        <span className="font-mono text-mono-sm uppercase tracking-wider">
          FREE EXPRESS DROP OVER $75 • 21+ VERIFIED
        </span>
      </div>
    </div>
  );
}

interface StoreHeaderProps {
  view: ViewName;
  activeCategory: 'all' | ProductCategory;
  bagCount: number;
  onNavigateHome: () => void;
  onNavigateCatalog: (category?: 'all' | ProductCategory, focusSearch?: boolean) => void;
  onNavigateCheckout: () => void;
}

export function StoreHeader({
  view,
  activeCategory,
  bagCount,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateCheckout,
}: StoreHeaderProps) {
  if (view === 'product') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
          <button
            type="button"
            onClick={() => onNavigateCatalog()}
            className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-md md:text-label-lg text-on-surface uppercase hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span className="hidden md:inline">Back to Menu</span>
            <span className="md:hidden">Menu</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="font-headline text-headline-sm text-on-surface uppercase tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:text-tertiary transition-colors duration-state-change"
          >
            StickyLeaf
          </button>

          <button
            type="button"
            onClick={onNavigateCheckout}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 md:gap-2 bg-primary text-on-primary border-2 border-on-surface rounded px-2.5 py-1 md:px-4 md:py-2 font-label text-label-md uppercase tracking-wider md:shadow-[3px_3px_0px_0px_#000000] hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md hidden md:inline" aria-hidden="true">
              shopping_bag
            </span>
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </header>
    );
  }

  if (view === 'checkout') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
        <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
          <button
            type="button"
            onClick={() => onNavigateCatalog()}
            className="inline-flex items-center gap-1.5 md:gap-2 font-label text-label-md md:text-label-lg text-on-surface uppercase hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
            <span className="hidden md:inline">Keep Shopping</span>
            <span className="md:hidden">Menu</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="font-headline text-headline-sm text-on-surface uppercase tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:text-tertiary transition-colors duration-state-change"
          >
            <span className="hidden md:inline">StickyLeaf Checkout</span>
            <span className="md:hidden">Checkout</span>
          </button>

          <span className="font-mono text-mono-sm bg-tertiary-container text-on-tertiary-container px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase whitespace-nowrap shrink-0">
            <span className="hidden md:inline">21+ ID Verified</span>
            <span className="md:hidden">21+ ID</span>
          </span>
        </div>
      </header>
    );
  }

  const isDropsActive = view === 'home';
  const isFlowerActive = view === 'catalog' && (activeCategory === 'flower' || activeCategory === 'all');
  const isGummiesActive = view === 'catalog' && activeCategory === 'gummies';
  const isCbdActive = view === 'catalog' && activeCategory === 'cbd';
  const isMerchActive = view === 'catalog' && (activeCategory === 'merch' || activeCategory === 'gear');

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-tertiary uppercase tracking-wider border-b-2 border-tertiary pb-0.5 whitespace-nowrap shrink-0 cursor-pointer'
      : 'font-label text-label-lg text-on-surface-variant uppercase tracking-wider hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <header className="sticky top-0 z-30 bg-surface border-b-2 border-outline">
      <div className="max-w-7xl mx-auto px-4 md:px-gutter-lg py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center gap-2 md:gap-2.5 shrink-0 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-primary text-on-primary border-2 border-on-surface rounded shadow-[2px_2px_0px_0px_#000000]">
            <span className="material-symbols-outlined text-title-md md:text-title-lg" aria-hidden="true">
              eco
            </span>
          </span>
          <span className="font-headline text-headline-sm text-on-surface uppercase tracking-tight whitespace-nowrap">
            StickyLeaf
          </span>
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          <button type="button" onClick={onNavigateHome} className={navLinkClass(isDropsActive)}>
            Drops
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('flower')}
            className={navLinkClass(isFlowerActive)}
          >
            Flower
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gummies')}
            className={navLinkClass(isGummiesActive)}
          >
            Gummies
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('cbd')}
            className={navLinkClass(isCbdActive)}
          >
            CBD
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('merch')}
            className={navLinkClass(isMerchActive)}
          >
            Merch &amp; Gear
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateCatalog(undefined, true)}
            aria-label="Search catalog"
            className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-surface-container-high text-on-surface border-2 border-outline rounded hover:border-tertiary hover:text-tertiary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>
          <button
            type="button"
            onClick={onNavigateCheckout}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 md:gap-2 bg-primary text-on-primary border-2 border-on-surface rounded px-3 py-1.5 md:px-4 md:py-2 font-label text-label-md uppercase tracking-wider md:shadow-[3px_3px_0px_0px_#000000] hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-lg md:text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface SharedFooterProps {
  onNavigateCatalog: (category?: 'all' | ProductCategory) => void;
}

export function SharedFooter({ onNavigateCatalog }: SharedFooterProps) {
  return (
    <footer className="hidden md:block bg-surface-container-lowest border-t-2 border-outline mt-12">
      <div className="max-w-7xl mx-auto px-gutter-lg py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-sm text-on-surface uppercase">StickyLeaf Dispensary</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            LICENSE #C10-0008421-LIC • 21+ ADULTS ONLY • LAB TESTED
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-label text-label-md text-on-surface-variant uppercase">
          <button
            type="button"
            onClick={() => onNavigateCatalog('flower')}
            className="hover:text-tertiary transition-colors cursor-pointer"
          >
            Flower
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gummies')}
            className="hover:text-tertiary transition-colors cursor-pointer"
          >
            Gummies
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('cbd')}
            className="hover:text-tertiary transition-colors cursor-pointer"
          >
            CBD
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('merch')}
            className="hover:text-tertiary transition-colors cursor-pointer"
          >
            Merch
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('gear')}
            className="hover:text-tertiary transition-colors cursor-pointer"
          >
            Accessories
          </button>
        </div>
      </div>
    </footer>
  );
}

interface MobileBottomNavProps {
  view: ViewName;
  bagCount: number;
  onNavigateHome: () => void;
  onNavigateCatalog: (category?: 'all' | ProductCategory) => void;
  onOpenFeaturedGrams: () => void;
  onNavigateCheckout: () => void;
}

export function MobileBottomNav({
  view,
  bagCount,
  onNavigateHome,
  onNavigateCatalog,
  onOpenFeaturedGrams,
  onNavigateCheckout,
}: MobileBottomNavProps) {
  if (view !== 'home' && view !== 'catalog') return null;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t-2 border-outline grid grid-cols-4 py-2 px-2"
    >
      <button
        type="button"
        onClick={onNavigateHome}
        className={`flex flex-col items-center gap-0.5 cursor-pointer ${
          view === 'home' ? 'text-tertiary' : 'text-on-surface-variant'
        }`}
      >
        <span
          className="material-symbols-outlined text-title-lg"
          style={view === 'home' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          aria-hidden="true"
        >
          home
        </span>
        <span className="font-label text-label-sm uppercase">Drops</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigateCatalog('all')}
        className={`flex flex-col items-center gap-0.5 cursor-pointer ${
          view === 'catalog' ? 'text-tertiary' : 'text-on-surface-variant'
        }`}
      >
        <span
          className="material-symbols-outlined text-title-lg"
          style={view === 'catalog' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          aria-hidden="true"
        >
          grid_view
        </span>
        <span className="font-label text-label-sm uppercase">Menu</span>
      </button>

      <button
        type="button"
        onClick={onOpenFeaturedGrams}
        className="flex flex-col items-center gap-0.5 text-on-surface-variant cursor-pointer"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          scale
        </span>
        <span className="font-label text-label-sm uppercase">Grams</span>
      </button>

      <button
        type="button"
        onClick={onNavigateCheckout}
        className="flex flex-col items-center gap-0.5 text-on-surface-variant cursor-pointer"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          shopping_bag
        </span>
        <span className="font-label text-label-sm uppercase tabular-nums">Bag ({bagCount})</span>
      </button>
    </nav>
  );
}
