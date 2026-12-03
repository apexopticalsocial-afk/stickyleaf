import { FormEvent, useState } from 'react';
import { CartItem } from '../data/products';
import { SafeImage } from './SafeImage';

interface CheckoutViewProps {
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearAndBrowse: () => void;
  onKeepShopping: () => void;
  onRestoreDemoStash: () => void;
}

type PaymentMethod = 'Debit' | 'Cashless ATM' | 'Cash at Drop-Off';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function CheckoutView({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearAndBrowse,
  onKeepShopping,
  onRestoreDemoStash,
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Debit');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 10;
  const tax = Number((subtotal * 0.12).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  const metaColorClass = (color: CartItem['metaColor']) => {
    if (color === 'tertiary') return 'text-tertiary';
    if (color === 'secondary-container') return 'text-secondary-container';
    return 'text-on-surface-variant';
  };

  const handlePlaceOrder = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (items.length === 0) {
      setFormError('Your stash bag is empty. Add items before locking in your order.');
      return;
    }

    const trimmedName = fullName.trim() || 'Devon Carter';
    const trimmedAddress = address.trim() || '420 Melrose Ave, Apt 4B, Los Angeles, CA 90046';
    const trimmedPhone = phone.trim() || '(323) 555-0194';

    if (fullName.trim().length > 0 && fullName.trim().length < 2) {
      setFormError('Please enter your full name matching your 21+ government ID.');
      return;
    }
    if (address.trim().length > 0 && address.trim().length < 6) {
      setFormError('Please enter a valid street address for express drop-off.');
      return;
    }

    setFormError(null);
    const randomNum = Math.floor(4000 + Math.random() * 5999);
    setConfirmedOrder({
      orderNumber: `SL-${randomNum}`,
      customerName: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
      paymentMethod,
      items: [...items],
      subtotal,
      shipping,
      tax,
      total,
    });
    onClearAndBrowse();
  };

  if (confirmedOrder) {
    return (
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-gutter-lg py-8 md:py-12">
        <section className="bg-surface-container-low border-2 border-tertiary rounded-md p-6 md:p-8 shadow-[6px_6px_0px_0px_#000000] flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-outline-variant pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div>
                <span className="font-mono text-mono-sm text-tertiary uppercase tracking-wider">
                  21+ ID Check At Door
                </span>
                <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase">
                  Order #{confirmedOrder.orderNumber} Locked In
                </h1>
              </div>
            </div>
            <span className="font-mono text-mono-md text-tertiary tabular-nums">
              ETA 35–50 MINS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-md">
            <div className="bg-surface-container border border-outline rounded p-4 flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">Recipient</span>
              <span className="font-title text-title-md text-on-surface">{confirmedOrder.customerName}</span>
              <span className="font-mono text-mono-sm text-on-surface-variant">{confirmedOrder.phone}</span>
            </div>
            <div className="bg-surface-container border border-outline rounded p-4 flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">Drop-Off &amp; Payment</span>
              <span className="font-body text-body-md text-on-surface">{confirmedOrder.address}</span>
              <span className="font-mono text-mono-sm text-tertiary">{confirmedOrder.paymentMethod}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-b border-outline-variant py-4">
            {confirmedOrder.items.map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-4 font-mono text-mono-md">
                <span className="text-on-surface">
                  {item.quantity}× {item.name} ({item.variantLabel})
                </span>
                <span className="tabular-nums text-on-surface">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="font-headline text-headline-sm text-on-surface uppercase">Total Paid / Due</span>
            <span className="font-mono text-headline-md text-tertiary tabular-nums">
              ${confirmedOrder.total.toFixed(2)}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onKeepShopping();
              }}
              className="flex-1 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-6 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors cursor-pointer"
            >
              Browse More Drops
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-lg py-5 md:py-10 pb-24 md:pb-10">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
          {/* Left: Stash Bag + Delivery Form */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
            {/* Bag Items */}
            <section className="flex flex-col gap-3 md:gap-4">
              <div className="flex items-center justify-between gap-4">
                <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase">
                  <span className="hidden md:inline">Your Stash ({totalUnits} {totalUnits === 1 ? 'Item' : 'Items'})</span>
                  <span className="md:hidden">Your Stash ({totalUnits})</span>
                </h1>
                {items.length === 0 && (
                  <button
                    type="button"
                    onClick={onRestoreDemoStash}
                    className="font-mono text-mono-sm text-tertiary uppercase hover:underline cursor-pointer"
                  >
                    Restore Stash
                  </button>
                )}
              </div>

              {items.length === 0 ? (
                <div className="bg-surface-container-low border-2 border-outline rounded-md p-8 text-center flex flex-col items-center gap-4">
                  <span className="material-symbols-outlined text-display-md text-on-surface-variant" aria-hidden="true">
                    shopping_bag
                  </span>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-headline-sm text-on-surface uppercase">Your Stash Is Empty</h2>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Add flower by the gram, gummies, CBD, or Drop 04 gear to lock in express drop-off.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onKeepShopping}
                    className="bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-5 py-2.5 font-label text-label-md uppercase tracking-wider cursor-pointer"
                  >
                    Explore The Menu
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="bg-surface-container-low border-2 border-outline rounded md:rounded-md p-3 md:p-4 flex items-center justify-between gap-3 md:gap-4"
                    >
                      <div className="flex items-center gap-3 md:gap-4 min-w-0">
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          className="w-12 h-12 md:w-16 md:h-16 rounded border border-outline-variant object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h2 className="font-title text-title-md text-on-surface truncate">
                            {item.name} — {item.variantLabel}
                          </h2>
                          <p className={`font-mono text-mono-sm tabular-nums ${metaColorClass(item.metaColor)}`}>
                            {item.metaLine}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="inline-flex items-center border-2 border-outline rounded bg-surface-container-high">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center font-mono text-mono-md text-on-surface hover:text-tertiary cursor-pointer"
                          >
                            −
                          </button>
                          <span className="px-2 font-mono text-mono-sm text-on-surface tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center font-mono text-mono-md text-on-surface hover:text-tertiary cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex flex-col items-end gap-0.5 min-w-[64px]">
                          <span className="font-mono text-mono-md text-on-surface tabular-nums">
                            ${(item.unitPrice * item.quantity).toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="font-mono text-label-sm text-on-surface-variant hover:text-secondary-container uppercase cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Delivery Details */}
            <section className="bg-surface-container-low border-2 border-outline rounded md:rounded-md p-4 md:p-6 flex flex-col gap-3 md:gap-5">
              <h2 className="font-headline text-headline-sm text-on-surface uppercase">Drop-Off Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                <label className="flex flex-col gap-1 md:gap-1.5">
                  <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                    Full Name (Matches ID)
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Devon Carter"
                    className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 py-2 md:px-4 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                  />
                </label>

                <label className="flex flex-col gap-1 md:gap-1.5">
                  <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                    Mobile Phone
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(323) 555-0194"
                    className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 py-2 md:px-4 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1 md:gap-1.5">
                <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                  <span className="hidden md:inline">Delivery Street Address</span>
                  <span className="md:hidden">Delivery Address</span>
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="420 Melrose Ave, Apt 4B, Los Angeles, CA 90046"
                  className="w-full bg-surface-container-lowest text-on-surface placeholder-outline border-2 border-outline rounded px-3 py-2 md:px-4 md:py-2.5 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-tertiary"
                />
              </label>

              <div className="flex flex-col gap-1.5 pt-1">
                <span className="font-label text-label-md text-on-surface uppercase tracking-wider">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Debit', 'Cashless ATM', 'Cash at Drop-Off'] as PaymentMethod[]).map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPaymentMethod(method)}
                        className={`border-2 rounded px-2 py-2 font-label text-label-sm md:text-label-md uppercase transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary border-on-surface'
                            : 'bg-surface-container-high text-on-surface-variant border-outline hover:border-tertiary'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <p role="alert" className="font-mono text-mono-sm text-error bg-error-container border border-error rounded px-3 py-2">
                  {formError}
                </p>
              )}
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-surface-container border-2 border-outline rounded md:rounded-md p-4 md:p-6 flex flex-col gap-4 md:gap-6 md:shadow-[6px_6px_0px_0px_#000000]">
            <h2 className="hidden md:block font-headline text-headline-md text-on-surface uppercase">
              Order Summary
            </h2>

            <div className="flex flex-col gap-2 md:gap-3 font-mono text-mono-md border-b-2 border-outline-variant pb-3 md:pb-4">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Express Drop</span>
                {shipping === 0 ? (
                  <span className="text-tertiary tabular-nums">FREE</span>
                ) : (
                  <span className="tabular-nums">${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">
                  <span className="hidden md:inline">Excise &amp; Sales Tax</span>
                  <span className="md:hidden">Tax</span>
                </span>
                <span className="tabular-nums">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-headline text-title-lg md:text-headline-sm text-on-surface uppercase">
                Total
              </span>
              <span className="font-mono text-title-lg md:text-headline-md text-tertiary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              disabled={items.length === 0}
              className="hidden md:inline-flex w-full items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-6 py-4 font-label text-label-lg uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-on-tertiary-container transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="tabular-nums">Lock In Order — ${total.toFixed(2)}</span>
            </button>

            <p className="font-mono text-mono-sm text-on-surface-variant text-center">
              Pay via Debit, Cashless ATM, or Cash at Drop-Off. 21+ ID check required.
            </p>
          </aside>
        </form>
      </main>

      {/* Mobile Sticky Bottom Lock-In CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t-2 border-outline p-4">
        <button
          type="button"
          onClick={() => handlePlaceOrder()}
          disabled={items.length === 0}
          className="w-full inline-flex items-center justify-center gap-2 bg-tertiary text-on-tertiary border-2 border-on-tertiary rounded px-4 py-3.5 font-label text-label-lg uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] disabled:opacity-50 cursor-pointer"
        >
          <span className="tabular-nums">Lock In Order — ${total.toFixed(2)}</span>
        </button>
      </div>
    </>
  );
}
