"use client";
import { Button } from "@/components/ui";
import { Product } from "@/types/product";
import { useCart } from "@/store/cart";
import { useToast } from "@/components/toast";

export function AddToCartButton({ product }: { product: Product }) {
  const { state, add, decrement } = useCart();
  const { add: toast } = useToast();
  const qty = state.items[product.id]?.qty || 0;
  if (qty > 0) {
    return (
      <div className="inline-flex items-center gap-2">
        <button
          aria-label="Decrease quantity"
          className="border-default inline-flex h-9 w-9 items-center justify-center rounded-md border hover:bg-black/5 dark:hover:bg-white/10"
          onClick={() => {
            decrement(product.id);
            if (qty - 1 <= 0) {
              toast({ title: "Removed from cart", description: product.title });
            }
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
          </svg>
        </button>
        <span className="min-w-6 text-center text-sm font-medium">{qty}</span>
        <button
          aria-label="Increase quantity"
          className="border-default inline-flex h-9 w-9 items-center justify-center rounded-md border hover:bg-black/5 dark:hover:bg-white/10"
          onClick={() => {
            add(product);
            toast({ title: "Added to cart", description: product.title, variant: "success" });
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    );
  }
  return (
    <Button
      onClick={() => {
        add(product);
        toast({ title: "Added to cart", description: product.title, variant: "success" });
      }}
      aria-label={`Add ${product.title} to cart`}
    >
      Add to Cart
    </Button>
  );
}
