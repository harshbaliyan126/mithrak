"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { productFilm } from "@/lib/content";
import { Ambient } from "./Ambient";
import { MuteIcon, PauseIcon, PlayIcon, SoundIcon } from "./Icons";

/**
 * Full-bleed ambient film inside the product grid (the buy box stays pinned over its right
 * side). Sound and pause controls sit in the left column, as on lore.world.
 */
export function ProductFilm({ product: p }: { product: Product }) {
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLElement>(null);

  // Only play while the section is on screen (saves data and battery).
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="pdp-film" ref={section} aria-label={`${p.name} film`}>
      <Ambient
        video={p.video ?? productFilm.video}
        colors={[p.gradient[1], p.gradient[0]]}
        paused={paused || !inView}
        muted={muted}
        zoom={p.video ? undefined : productFilm.zoom}
      />
      <div className="film-controls">
        <button className="glass" aria-label={muted ? "Unmute film" : "Mute film"} onClick={() => setMuted((x) => !x)}>
          {muted ? <MuteIcon /> : <SoundIcon />}
        </button>
        <button className="glass" aria-label={paused ? "Play film" : "Pause film"} onClick={() => setPaused((x) => !x)}>
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  );
}
