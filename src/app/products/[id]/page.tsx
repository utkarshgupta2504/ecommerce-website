import Image from "next/image";
import { notFound } from "next/navigation";
import { fetchProduct } from "@/lib/api";
import { Container } from "@/components/ui";
import { AddToCartButton } from "./add-to-cart";

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await fetchProduct(id).catch(() => null);
  if (!product) return notFound();

  return (
    <>
      <Container>
        <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-black/5 dark:bg-white/5">
            <Image src={product.image} alt={product.title} fill className="object-contain p-6" />
          </div>
          <div className="space-y-4">
            <h1 className="text-2xl leading-tight font-semibold">{product.title}</h1>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
              <span className="rounded bg-black/5 px-2 py-1 text-xs capitalize dark:bg-white/10">
                {product.category}
              </span>
            </div>
            <p className="text-sm leading-6 opacity-80">{product.description}</p>
            <div className="text-sm opacity-80">
              Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
            </div>
            <div className="pt-2">
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
