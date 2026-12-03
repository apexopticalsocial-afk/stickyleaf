import { useEffect, useState } from 'react';
import { Product } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  product: Product;
  onAddToBag: (product: Product, variantIndex: number) => void;
}

export function ProductDetailView({ product, onAddToBag }: ProductDetailViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(product.defaultVariantIndex);

  useEffect(() => {
    setSelectedIndex(product.defaultVariantIndex);
  }, [product.id, product.defaultVariantIndex]);

  const selectedVariant = product.variants[selectedIndex] ?? product.variants[0];
  const formattedPrice = selectedVariant.price.toFixed(2);
  const gridColsClass =
    product.variants.length >= 5
      ? 'grid-cols-5'
      : product.variants.length === 4
        ? 'grid-cols-4'
        : 'grid-cols-2';

  const badgeColor =
    product.badgeVariant === 'secondary'
      ? 'bg-secondary text-on-secondary'
      : product.badgeVariant === 'tertiary'
        ? 'bg-tertiary-container text-on-tertiary-container'
        : product.badgeVariant === 'surface'
          ? 'bg-surface-variant text-on-surface-variant'
          : 'bg-primary text-on-primary';

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-10 pb-24 md:pb-10 flex flex-col gap-5 md:gap-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-10 items-start">
          {/* Left: Media Showcase */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="w-full aspect-square bg-surface-container-lowest border-2 border-outline rounded-md overflow-hidden shadow-[4px_4px_0px_0px_#000000] md:shadow-[6px_6px_0px_0px_#000000]">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="hidden md:grid grid-cols-3 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-surface-container-low border-2 border-outline rounded p-3 flex flex-col gap-1"
                >
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                    {spec.label}
                  </span>
                  <span
                    className={`font-mono text-title-lg tabular-nums ${
                      spec.highlight ? 'text-tertiary' : 'text-on-surface'
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info + Gram/Variant Picker */}
          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6 md:bg-surface-container-low md:border-2 md:border-outline md:rounded-md md:p-8 md:shadow-[6px_6px_0px_0px_#000000]">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`font-label text-label-md px-2.5 py-0.5 md:px-3 md:py-1 rounded-full uppercase ${badgeColor}`}>
                  {product.badgeText}
                </span>
                {product.secondaryTag && (
                  <span className="hidden md:inline-block font-mono text-mono-sm bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full uppercase">
                    {product.secondaryTag}
                  </span>
                )}
                <span className="md:hidden font-mono text-mono-sm text-tertiary tabular-nums">
                  {product.specs[0]?.value} {product.specs[0]?.label} • {product.specs[1]?.value}
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
                {product.name}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                {product.fullDescription}
              </p>
            </div>

            {/* Interactive Gram / Variant Picker */}
            <div className="bg-surface-container-low md:bg-transparent border-2 border-outline md:border-0 md:border-t-2 md:border-outline-variant rounded-md md:rounded-none p-4 md:p-0 md:pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md md:text-label-lg text-on-surface uppercase tracking-wider">
                  {product.variantHeading}
                </span>
                <span className="font-mono text-mono-md text-tertiary tabular-nums">
                  {selectedVariant.label} — ${formattedPrice}
                </span>
              </div>

              <div className={`grid ${gridColsClass} gap-2 md:gap-2.5`}>
                {product.variants.map((variant, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedIndex(idx)}
                      className={`border-2 rounded py-2.5 md:py-3 px-2 flex flex-col items-center gap-0.5 transition-colors duration-state-change cursor-pointer ${
                        isSelected
                          ? 'bg-tertiary text-on-tertiary border-on-tertiary'
                          : 'bg-surface-container-high text-on-surface border-outline hover:border-tertiary'
                      }`}
                    >
                      <span className="font-mono text-mono-sm md:text-mono-md tabular-nums">
                        {variant.label}
                      </span>
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          isSelected ? '' : 'text-on-surface-variant'
                        }`}
                      >
                        ${variant.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terpene & Effects */}
            <div className="flex flex-wrap gap-2">
              {product.effects.map((effect) => (
                <span
                  key={effect}
                  className="font-label text-label-md bg-surface-container-high text-on-surface border border-outline rounded-full px-3 py-1"
                >
                  {effect}
                </span>
              ))}
            </div>

            {/* Desktop Primary Add CTA */}
            <div className="hidden md:flex pt-2 flex-col gap-3">
              <button
                type="button"
                onClick={() => onAddToBag(product, selectedIndex)}
                className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-6 py-4 font-label text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span className="tabular-nums">
                  Add {selectedVariant.label} to Bag — ${formattedPrice}
                </span>
              </button>
              <span className="font-mono text-mono-sm text-on-surface-variant text-center">
                COA Lab Verified • Ships Discreetly Same Day
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Add CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t-2 border-outline p-4">
        <button
          type="button"
          onClick={() => onAddToBag(product, selectedIndex)}
          className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_shopping_cart
          </span>
          <span className="tabular-nums">
            Add {selectedVariant.label} to Bag — ${formattedPrice}
          </span>
        </button>
      </div>
    </>
  );
}
