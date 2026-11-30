'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { getReviews, pillars, type Review } from '@/lib/content';
import type { Product } from '@/lib/products';
import { ChevronLeft, ChevronRight } from './Icons';

/**
 * Philosophy, Craft and Biodiversity as one section, rendered inside the product grid:
 * text and the "‹ 1 / 3 ›" arrows in the left column, the matching image in the centre
 * column, buy box on the right. The arrows step through the three.
 */
export function Pillars() {
  const [i, setI] = useState(0);
  const n = pillars.length;
  const go = (dir: 1 | -1) => setI((x) => (x + dir + n) % n);
  const p = pillars[i];

  return (
    <section
      className='pillar'
      aria-label='Philosophy, craft and biodiversity'
      aria-roledescription='carousel'
    >
      <div className='pillar-text'>
        <div key={p.title} className='pillar-copy' aria-live='polite'>
          <p className='label'>{p.title}</p>
          <p>{p.body}</p>
          {p.link && (
            <Link href={p.link.href} className='label arrow-link'>
              {p.link.label} ▸
            </Link>
          )}
        </div>
        <div className='pillar-controls'>
          <button aria-label='Previous' onClick={() => go(-1)}>
            <ChevronLeft />
          </button>
          <span className='label'>
            {i + 1} / {n}
          </span>
          <button aria-label='Next' onClick={() => go(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className='pillar-media'>
        <div
          className='pillar-track'
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {pillars.map((x, k) => (
            <div key={x.title} className='pillar-slide' aria-hidden={k !== i}>
              <Image
                src={x.image.src}
                alt={x.image.alt}
                fill
                sizes='(max-width: 900px) 100vw, 476px'
                className='pillar-img'
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PAGE = 5;
const CLAMP = 220; // characters before "Read more"

function Stars({ rating }: { rating: number }) {
  return (
    <span className='stars' role='img' aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          width='14'
          height='14'
          viewBox='0 0 24 24'
          aria-hidden='true'
        >
          <path
            d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z'
            fill={n <= Math.round(rating) ? 'currentColor' : 'none'}
            stroke='currentColor'
            strokeWidth='1.2'
          />
        </svg>
      ))}
    </span>
  );
}

function ReviewRow({ r, product: p }: { r: Review; product: Product }) {
  const [open, setOpen] = useState(false);
  const long = r.body.length > CLAMP;
  const text =
    long && !open
      ? r.body.slice(0, CLAMP).replace(/\s+\S*$/, '') + ' …'
      : r.body;

  return (
    <li className='review'>
      <p className='label review-name'>{r.name}</p>
      <div className='review-main'>
        <Stars rating={r.rating} />
        <p>
          {text}{' '}
          {long && (
            <button className='review-more' onClick={() => setOpen((x) => !x)}>
              {open ? 'Read less' : 'Read more'}
            </button>
          )}
        </p>
        <p className='review-product'>
          {p.images?.[0] && (
            <Image
              src={p.images[0]}
              alt=''
              width={24}
              height={30}
              className='review-thumb'
            />
          )}
          <span>{p.name}</span>
        </p>
      </div>
      <time className='review-date' dateTime={r.date}>
        {r.date}
      </time>
    </li>
  );
}

/** Lore-style reviews: overall score, then one wide row per review (name · review · date). */
export function Reviews({ product: p }: { product: Product }) {
  const reviews = getReviews(p.slug);
  const [shown, setShown] = useState(PAGE);
  if (!reviews.length) return null;

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <section className='reviews' id='reviews'>
      <div className='reviews-head'>
        {/* <p className="label">Reviews</p> */}
        {/* <h2 className="serif-heading">{avg.toFixed(1)} / 5</h2> */}
        {/* <p className='label'> */}
        {/* From {reviews.length} review{reviews.length === 1 ? '' : 's'} */}
        {/* </p> */}
      </div>
      <div className='reviews-inner'>
        <ul className='reviews-list'>
          {reviews.slice(0, shown).map((r) => (
            <ReviewRow key={r.id} r={r} product={p} />
          ))}
        </ul>
        {shown < reviews.length && (
          <button
            className='label reviews-more'
            onClick={() => setShown((s) => s + PAGE)}
          >
            Show more reviews
          </button>
        )}
      </div>
    </section>
  );
}
