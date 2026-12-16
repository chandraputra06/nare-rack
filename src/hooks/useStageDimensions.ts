import { useState, useEffect, useMemo } from 'react';
import type { RefObject } from 'react';
import { A3_ASPECT } from '../constants/theme';
import type { ManualPage, StageSize } from '../types/manual';

interface UseStageDimensionsOptions {
  stageRef: RefObject<HTMLElement | null>;
  pages: ManualPage[];
  currentPage: number;
  layoutDependencies: unknown[];
}

/**
 * Memantau ukuran kontainer stage secara responsif dan menghitung dimensi
 * lembar buku A3 Landscape agar selalu proporsional dan pas di layar.
 */
export function useStageDimensions({
  stageRef,
  pages,
  currentPage,
  layoutDependencies,
}: UseStageDimensionsOptions): StageSize {
  const [stageSize, setStageSize] = useState<StageSize>({ width: 1024, height: 640 });

  useEffect(() => {
    const updateSize = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    if (observer && stageRef.current) {
      observer.observe(stageRef.current);
    }

    window.addEventListener('resize', updateSize);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateSize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageRef, ...layoutDependencies]);

  return useMemo(() => {
    const page = pages[currentPage] ?? pages[0];
    const aspect =
      page && page.width && page.height ? page.width / page.height : A3_ASPECT;
    const horizontalMargin = stageSize.width >= 640 ? 148 : 28;
    const verticalMargin = 36;
    const maxW = Math.max(260, stageSize.width - horizontalMargin);
    const maxH = Math.max(200, stageSize.height - verticalMargin);

    let width = maxW;
    let height = width / aspect;

    if (height > maxH) {
      height = maxH;
      width = height * aspect;
    }

    return {
      width: Math.floor(width),
      height: Math.floor(height),
    };
  }, [pages, currentPage, stageSize]);
}
