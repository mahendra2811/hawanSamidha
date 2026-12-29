"use client";

import { ShoppingBag, Plus, Minus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCart, type CartLine } from "@/store/cart";
import { buttonClasses } from "@/components/ui/Button";

/**
 * Full-width add-to-cart that becomes an inline −/qty/+ bar once the product is
 * in the cart. Dropping to 0 removes the line and reverts to the button.
 * Takes a ready cart line, not the whole product: every prop here is serialised
 * into the page HTML once per card.
 * Lives outside the card's PDP link, so its clicks never navigate.
 */
export function CardCartControl({ line }: { line: Omit<CartLine, "qty"> }) {
  const t = useTranslations("Product");
  const { slug, tierId } = line;
  const qty = useCart(
    (s) => s.lines.find((l) => l.slug === slug && l.tierId === tierId)?.qty ?? 0,
  );
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  function addOne() {
    add(line);
  }

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={addOne}
        className={buttonClasses(
          "primary",
          "sm",
          "w-full whitespace-nowrap gap-1.5 px-2 text-xs sm:text-sm",
        )}
      >
        <ShoppingBag size={14} aria-hidden />
        {/* Short label on mobile, full label from sm up. */}
        <span className="sm:hidden">{t("add")}</span>
        <span className="hidden sm:inline">{t("addToCart")}</span>
      </button>
    );
  }

  return (
    <div
      className="grad-gold flex h-9 w-full items-center justify-between rounded px-0.5 text-on-gold"
      role="group"
      aria-label={t("quantity")}
    >
      <button
        type="button"
        onClick={() => (qty <= 1 ? remove(slug, tierId) : setQty(slug, tierId, qty - 1))}
        aria-label="Decrease quantity"
        className="grid h-8 w-8 place-items-center rounded hover:bg-black/10"
      >
        <Minus size={16} aria-hidden />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={addOne}
        aria-label="Increase quantity"
        className="grid h-8 w-8 place-items-center rounded hover:bg-black/10"
      >
        <Plus size={16} aria-hidden />
      </button>
    </div>
  );
}
