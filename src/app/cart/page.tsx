"use client";
import Image from "next/image";
import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { useCart } from "@/store/cart";
import { useToast } from "@/components/toast";

export default function CartPage() {
  const { state, remove } = useCart();
  const { add } = useToast();
  const items = Object.values(state.items);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);

  return (
    <Container>
      <div className="space-y-4 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Your Cart</h1>
          <Link href="/products" className="text-sm underline opacity-80 hover:opacity-100">
            Continue shopping
          </Link>
        </div>
        {items.length === 0 ? (
          <p className="opacity-80">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {items.map(({ id, qty, product }) => (
              <div
                key={id}
                className="border-default flex items-center gap-4 rounded-lg border p-3"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-black/5 dark:bg-white/5">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="flex-1">
                  <div className="line-clamp-2 text-sm">{product.title}</div>
                  <div className="mt-1 text-xs opacity-80">Qty: {qty}</div>
                </div>
                <div className="font-semibold">${(qty * product.price).toFixed(2)}</div>
                <Button
                  variant="outline"
                  onClick={() => {
                    remove(id);
                    add({ title: "Removed from cart", description: product.title });
                  }}
                >
                  Remove
                </Button>
              </div>
            ))}
            <div className="border-default flex items-center justify-between border-t pt-3">
              <div className="text-sm opacity-80">Items: {count}</div>
              <div className="text-lg font-semibold">Subtotal: ${subtotal.toFixed(2)}</div>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
