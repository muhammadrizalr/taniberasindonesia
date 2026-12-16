'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '@/data/content';

function GalleryCard({
  item,
  heightClass,
  index,
}: {
  item: GalleryItem;
  heightClass: string;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-2xl bg-[#F6F5EF] ${heightClass}`}
    >
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        referrerPolicy="no-referrer"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
      />
      <div className="absolute inset-x-4 bottom-4 rounded-xl bg-black/45 backdrop-blur-md border border-white/12 p-4 text-white">
        <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
        <p className="mt-1 text-xs sm:text-[13px] text-white/85 leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export function AgricultureGallery() {
  const [tallLeft, wideTopRight, smallMidRight, smallLowRight, wideBottomLeft, wideBottomRight] =
    GALLERY_ITEMS;

  return (
    <section id="pertanian" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#171D18] text-balance">
            Showcasing the Beauty and Innovation of Sustainable Agriculture{' '}
            <span className="text-[#171D18]/45 font-semibold">
              Through Real Indonesian Harvests
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#171D18]/70 leading-relaxed max-w-2xl mx-auto">
            Melihat perjalanan hasil pertanian berkualitas dari proses penanaman
            di hamparan sawah hingga menjadi beras pilihan siap santap.
          </p>
        </div>

        {/* Asymmetric Masonry Grid matching reference */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left tall feature card */}
          {tallLeft && (
            <div className="lg:col-span-5">
              <GalleryCard
                item={tallLeft}
                heightClass="min-h-[340px] lg:h-[540px]"
                index={0}
              />
            </div>
          )}

          {/* Right stacked asymmetric grid */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {wideTopRight && (
              <GalleryCard
                item={wideTopRight}
                heightClass="min-h-[240px] lg:h-[260px]"
                index={1}
              />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {smallMidRight && (
                <GalleryCard
                  item={smallMidRight}
                  heightClass="min-h-[230px] lg:h-[260px]"
                  index={2}
                />
              )}
              {smallLowRight && (
                <GalleryCard
                  item={smallLowRight}
                  heightClass="min-h-[230px] lg:h-[260px]"
                  index={3}
                />
              )}
            </div>
          </div>

          {/* Bottom 2-column gallery row to showcase all 6 agriculture stages */}
          {wideBottomLeft && (
            <div className="lg:col-span-6">
              <GalleryCard
                item={wideBottomLeft}
                heightClass="min-h-[240px] lg:h-[270px]"
                index={4}
              />
            </div>
          )}
          {wideBottomRight && (
            <div className="lg:col-span-6">
              <GalleryCard
                item={wideBottomRight}
                heightClass="min-h-[240px] lg:h-[270px]"
                index={5}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
