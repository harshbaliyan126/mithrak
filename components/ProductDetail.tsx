"use client";

import { useState } from "react";
import Image from "next/image";
import { getNotesImage, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { Bottle } from "./Bottle";
import { ChevronDown } from "./Icons";
import { ProductFilm } from "./ProductFilm";
import { ProductMedia } from "./ProductMedia";
import { Pillars } from "./ProductSections";
import { useStore } from "./StoreProvider";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`acc ${open ? "is-open" : ""}`}>
      <button className="acc-head label" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {title} <ChevronDown />
      </button>
      <div className="acc-body">
        <div>
          <p>{children}</p>
        </div>
      </div>
    </div>
  );
}

/** Lifestyle photo below the notes (from /public/images). */
function NotesImage({ p }: { p: Product }) {
  return (
    <div className="pdp-notes-image">
      <div className="pdp-still">
        <Image src={getNotesImage(p)} alt={p.name} fill sizes="(max-width: 900px) 100vw, 480px" className="media-img" />
      </div>
    </div>
  );
}

/**
 * Product page, laid out like lore.world: one continuous background; the buy box stays
 * pinned in the right column through the product, the film and the philosophy section.
 * `children` (By you, reviews) render below, on the same background.
 */
export function ProductDetail({ product: p, children }: { product: Product; children?: React.ReactNode }) {
  const { add, openDrawer } = useStore();
  const [size, setSize] = useState(p.sizes[0]);

  return (
    <div
      className={`pdp ${p.texture && p.textureTone === "light" ? "pdp-light" : ""}`}
      style={
        {
          "--pdp-bg": p.texture
            ? `url("${p.texture}") center / cover fixed`
            : `linear-gradient(180deg, ${p.gradient[0]} 0%, ${p.gradient[1]} 100%)`,
          "--pdp-bg-wide": p.textureWide ? `url("${p.textureWide}") center / cover fixed` : undefined,
        } as React.CSSProperties
      }
    >
      <div className="pdp-cols">
        <aside className="pdp-left">
          <p className="pdp-descriptor">{p.descriptor}</p>
        </aside>

        <div className="pdp-center">
          <div className="pdp-hero">
            {p.images?.[0] ? (
              <div className="pdp-hero-media">
                <ProductMedia product={p} index={0} priority sizes="(max-width: 900px) 100vw, 480px" />
              </div>
            ) : (
              <Bottle liquid={p.liquid} name={`pdp-${p.slug}`} set={p.family === "Set"} className="pdp-bottle" />
            )}
          </div>

          {/* Buy box repeats here on mobile, where the right column is hidden. */}
          <BuyBox
            p={p}
            size={size}
            setSize={setSize}
            onAdd={() => (add(p.slug, size.label), openDrawer("cart"))}
            mobile
          />

          <div className="pdp-story">
            <p>{p.description}</p>
            <p>Perfumer: Mithrak Atelier</p>
            <Accordion title="Wearing it">{p.wearing}</Accordion>
            <Accordion title="Ingredients">{p.ingredients}</Accordion>
          </div>

          <div className="pdp-notes">
            <p className="label">Notes</p>
            {p.notes.map((n) => (
              <p key={n} className="pdp-note">
                {n}
              </p>
            ))}
          </div>

          <NotesImage p={p} />
        </div>

        <ProductFilm product={p} />
        <Pillars />

        <aside className="pdp-right">
          <BuyBox p={p} size={size} setSize={setSize} onAdd={() => (add(p.slug, size.label), openDrawer("cart"))} />
        </aside>
      </div>

      {children}
    </div>
  );
}

function BuyBox({
  p,
  size,
  setSize,
  onAdd,
  mobile,
}: {
  p: Product;
  size: Product["sizes"][number];
  setSize: (s: Product["sizes"][number]) => void;
  onAdd: () => void;
  mobile?: boolean;
}) {
  return (
    <div className={`buy ${mobile ? "buy-mobile" : ""}`}>
      <h1 className="buy-name">{p.name}</h1>
      <p className="label">{p.subtitle}</p>
      {p.sizes.length > 1 && (
        <div className="buy-sizes" role="radiogroup" aria-label="Size">
          {p.sizes.map((s) => (
            <button
              key={s.label}
              role="radio"
              aria-checked={s.label === size.label}
              className={`label ${s.label === size.label ? "is-active" : ""}`}
              onClick={() => setSize(s)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      <button className="buy-add label" onClick={onAdd}>
        <span>Add to cart</span>
        <span>{formatPrice(size.price)}</span>
      </button>
    </div>
  );
}
