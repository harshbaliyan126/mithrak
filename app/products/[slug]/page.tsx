import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstagramStories } from "@/components/InstagramStories";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductRail } from "@/components/ProductRail";
import { Reviews } from "@/components/ProductSections";
import { featuredSlugs, getProduct, getProducts, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

// Rebuild in the background every 6 hours so the "By you" photos stay current.
export const revalidate = 21600;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  // "Fragrances" row: only the four featured products.
  const more = getProducts(featuredSlugs);

  // Order follows lore.world's product page: product → notes → film → philosophy / craft /
  // biodiversity (all inside ProductDetail) → "By you" → reviews, all on the product
  // texture; then the "Fragrances" row on the plain page.
  return (
    <>
      <ProductDetail product={p}>
        <InstagramStories count={3} heading="The stories we share" />
        <Reviews product={p} />
      </ProductDetail>
      <ProductRail
        products={more}
        label="Fragrances"
        heading={
          <div className="section-head">
            <h2 className="serif-heading">Fragrances</h2>
            <Link href="/shop" className="label arrow-link">
              View all ▸
            </Link>
          </div>
        }
      />
    </>
  );
}
