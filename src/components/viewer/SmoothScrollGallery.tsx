import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { ManualPage } from '../../types/manual';
import { PageContent } from './PageContent';

interface SmoothScrollGalleryProps {
  pages: ManualPage[];
}

export function SmoothScrollGallery({ pages }: SmoothScrollGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  if (pages.length === 0) return null;

  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {/* Reading Progress Bar */}
      <motion.div
        className="h-1 bg-[#6B7D3C] origin-left z-30 shrink-0"
        style={{ scaleX: smoothScrollProgress }}
      />

      <div
        ref={scrollContainerRef}
        className="flex-1 w-full overflow-y-auto scroll-smooth px-4 sm:px-8 py-6 space-y-8"
      >
        <div className="max-w-5xl mx-auto space-y-8 pb-16">
          {pages.map((page, idx) => (
            <motion.div
              key={page.id || idx}
              id={`scroll-page-${idx}`}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 150, damping: 24 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-extrabold text-[#72665C]">
                  Halaman {idx + 1} / {pages.length}
                </span>
                <span className="text-xs font-bold text-[#6B7D3C]">{page.title}</span>
              </div>
              <div
                className="w-full rounded-2xl overflow-hidden bg-[#FAF5EB] border border-[#D8C9AE] shadow-[0_20px_50px_-18px_rgba(45,36,30,0.22)]"
                style={{ aspectRatio: `${page.width} / ${page.height}` }}
              >
                <PageContent page={page} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
