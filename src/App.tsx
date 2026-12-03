import { useEffect, useState } from 'react';
import { CatalogView } from './components/CatalogView';
import { CheckoutView } from './components/CheckoutView';
import { HomeView } from './components/HomeView';
import {
  MobileBottomNav,
  PromoTicker,
  SharedFooter,
  StoreHeader,
  ViewName,
} from './components/LayoutChrome';
import { ProductDetailView } from './components/ProductDetailView';
import {
  CartItem,
  INITIAL_CART_ITEMS,
  PRODUCTS,
  Product,
  ProductCategory,
} from './data/products';

const CART_STORAGE_KEY = 'stickyleaf_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Ignore storage read failures
  }
  return INITIAL_CART_ITEMS;
}

export default function App() {
  const [view, setView] = useState<ViewName>('home');
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shouldFocusSearch, setShouldFocusSearch] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string>('purple-runtz');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write failures
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    setView('home');
    scrollToTop();
  };

  const navigateCatalog = (category?: 'all' | ProductCategory, focusSearch = false) => {
    if (category !== undefined) {
      setActiveCategory(category);
    }
    setShouldFocusSearch(focusSearch);
    setView('catalog');
    scrollToTop();
  };

  const navigateProduct = (productId: string) => {
    setSelectedProductId(productId);
    setView('product');
    scrollToTop();
  };

  const navigateCheckout = () => {
    setView('checkout');
    scrollToTop();
  };

  const addToBag = (product: Product, variantIndex: number) => {
    const variant = product.variants[variantIndex] ?? product.variants[0];
    const key = `${product.id}::${variant.label}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const nextItem: CartItem = {
        key,
        productId: product.id,
        name: product.name,
        variantLabel: variant.label,
        metaLine: product.potencyLine,
        metaColor: product.potencyColor,
        unitPrice: variant.price,
        quantity: 1,
        image: product.image,
        imageAlt: product.name,
      };
      return [...prev, nextItem];
    });

    setToastMessage(`Added ${product.name} (${variant.label}) to Bag`);
  };

  const handleQuickAdd = (product: Product) => {
    addToBag(product, product.defaultVariantIndex);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const showPromoTicker = view !== 'checkout';
  const mobileBottomPadClass = view === 'home' || view === 'catalog' ? 'pb-20 md:pb-0' : '';

  return (
    <div className={`bg-surface text-on-surface font-body min-h-screen flex flex-col ${mobileBottomPadClass}`}>
      <PromoTicker visible={showPromoTicker} />

      <StoreHeader
        view={view}
        activeCategory={activeCategory}
        bagCount={bagCount}
        onNavigateHome={navigateHome}
        onNavigateCatalog={navigateCatalog}
        onNavigateCheckout={navigateCheckout}
      />

      {view === 'home' && (
        <HomeView
          onNavigateCatalog={navigateCatalog}
          onSelectProduct={navigateProduct}
          onQuickAdd={handleQuickAdd}
        />
      )}

      {view === 'catalog' && (
        <CatalogView
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          shouldFocusSearch={shouldFocusSearch}
          onSearchFocused={() => setShouldFocusSearch(false)}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSelectProduct={navigateProduct}
          onQuickAdd={handleQuickAdd}
        />
      )}

      {view === 'product' && (
        <ProductDetailView
          product={selectedProduct}
          onAddToBag={addToBag}
        />
      )}

      {view === 'checkout' && (
        <CheckoutView
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearAndBrowse={() => setCart([])}
          onKeepShopping={() => navigateCatalog()}
          onRestoreDemoStash={() => setCart(INITIAL_CART_ITEMS)}
        />
      )}

      {view !== 'checkout' && <SharedFooter onNavigateCatalog={navigateCatalog} />}

      <MobileBottomNav
        view={view}
        bagCount={bagCount}
        onNavigateHome={navigateHome}
        onNavigateCatalog={navigateCatalog}
        onOpenFeaturedGrams={() => navigateProduct('purple-runtz')}
        onNavigateCheckout={navigateCheckout}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto z-40 bg-surface-container-highest text-on-surface border-2 border-tertiary rounded-md px-4 py-3 shadow-[4px_4px_0px_0px_#000000] flex items-center justify-between gap-4"
        >
          <span className="font-mono text-mono-sm text-tertiary uppercase">{toastMessage}</span>
          <button
            type="button"
            onClick={navigateCheckout}
            className="font-label text-label-md text-on-surface uppercase underline hover:text-tertiary shrink-0 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
