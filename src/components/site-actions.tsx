"use client";
import Link from "next/link";
import { Button } from "@/components/ui";
import { useTheme } from "@/components/theme-provider";
import { useCart } from "@/store/cart";
import { useToast } from "@/components/toast";

export function SiteActions() {
  const { theme, toggle } = useTheme();
  const { state } = useCart();
  useToast();
  const count = Object.values(state.items).reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/cart"
        aria-label="Open cart"
        className="border-default relative inline-flex h-9 w-9 items-center justify-center rounded-md border hover:bg-black/5 dark:hover:bg-white/10"
      >
        <span aria-hidden>🛒</span>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[var(--foreground)] px-1 text-[10px] font-semibold text-[var(--background)] shadow-sm">
            {count}
          </span>
        )}
      </Link>
      <Button aria-label="Toggle theme" onClick={toggle} variant="outline">
        {theme === "dark" ? "Light" : "Dark"}
      </Button>
    </div>
  );
}
