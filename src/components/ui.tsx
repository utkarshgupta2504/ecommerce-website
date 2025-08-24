import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="border-default bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            FlowAutomate Shop
          </Link>
          <div className="flex items-center gap-2">{children}</div>
        </div>
      </Container>
    </header>
  );
}

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" },
) {
  const { className = "", variant = "primary", ...rest } = props;
  const base =
    "h-9 px-4 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--background)] disabled:opacity-60 disabled:cursor-not-allowed";
  const styles =
    variant === "primary"
      ? "bg-[var(--foreground)] text-[var(--background)] border border-default hover:opacity-90 focus:ring-[var(--foreground)] shadow-sm"
      : "border border-default hover:bg-black/5 dark:hover:bg-white/10 focus:ring-[var(--foreground)]";
  return <button className={`${base} ${styles} ${className}`} {...rest} />;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return (
    <input
      className={`border-default h-9 w-full rounded-md border bg-transparent px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--foreground)] focus:ring-offset-2 focus:ring-offset-[var(--background)] ${className}`}
      {...rest}
    />
  );
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: { label: string; value: string }[];
  },
) {
  const { className = "", options, ...rest } = props;
  return (
    <select
      className={`border-default h-9 rounded-md border bg-transparent px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--foreground)] focus:ring-offset-2 focus:ring-offset-[var(--background)] ${className}`}
      {...rest}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-background">
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function ProductCard({ product, href }: { product: Product; href: string }) {
  return (
    <Link
      href={href}
      className="group border-default bg-background overflow-hidden rounded-lg border transition-all hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-4 transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-3">
        <div className="line-clamp-2 min-h-[2.5rem] text-sm">{product.title}</div>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          <span className="rounded bg-black/5 px-2 py-1 text-xs capitalize dark:bg-white/10">
            {product.category}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-md bg-neutral-200 dark:bg-white/10 ${className}`} />;
}
