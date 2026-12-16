'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { siteConfig, type ImpactMetric } from '@/data/site-config';

function AnimatedCounter({
  metric,
  start,
}: {
  metric: ImpactMetric;
  start: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(metric.target);

  useEffect(() => {
    if (prefersReducedMotion || !start) return;

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * metric.target);
      setValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, metric.target, prefersReducedMotion]);

  const displayValue = prefersReducedMotion ? metric.target : value;

  return (
    <div className="border-t border-[#171D18]/12 pt-5">
      <p className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171D18] font-mono tabular-nums">
        {displayValue}
        {metric.suffix}
      </p>
      <p className="mt-2 text-sm font-semibold text-[#173D2B]">{metric.label}</p>
      <p className="mt-1 text-xs text-[#171D18]/60 leading-relaxed">
        {metric.detail}
      </p>
    </div>
  );
}

export function ImpactNumbers() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className="py-16 sm:py-20 bg-[#F6F5EF] border-y border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6">
            <h2
              id="impact-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171D18]"
            >
              Our Impact{' '}
              <span className="text-[#171D18]/45 font-semibold">in Numbers</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm text-[#171D18]/75 leading-relaxed max-w-xl">
              Komitmen kami terhadap pertanian berkelanjutan terwujud melalui
              kemitraan yang terukur, mendukung kesejahteraan petani lokal, dan
              menjaga ketahanan pangan keluarga.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {siteConfig.impactMetrics.map((metric) => (
            <AnimatedCounter
              key={metric.id}
              metric={metric}
              start={hasEntered}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-[#171D18]/55">
          {siteConfig.impactFootnote}
        </p>
      </div>
    </section>
  );
}
