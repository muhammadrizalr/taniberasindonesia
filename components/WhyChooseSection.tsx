'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Factory, ShieldCheck, Sprout, Truck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '@/data/content';

const ICON_MAP = {
  'shield-check': ShieldCheck,
  sprout: Sprout,
  factory: Factory,
  truck: Truck,
} as const;

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="py-20 sm:py-24 bg-[#F6F5EF] border-y border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              Komitmen Mutu TaniBeras
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
            >
              Why Choose TaniBeras?
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-[#171D18]/72 leading-relaxed max-w-xl">
              Setiap butir beras melewati pengawasan mutu terpadu mulai dari
              pemilihan gabah di lahan petani mitra hingga pengemasan higienis.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-white p-6 border border-[#171D18]/8 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#173D2B] text-[#8BC34A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#171D18]/40 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#171D18]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#171D18]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
