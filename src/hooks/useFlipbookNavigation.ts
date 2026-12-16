import { useState, useEffect, useRef, useCallback } from 'react';
import type { RefObject } from 'react';
import { FLIP_DURATION_MS, MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '../constants/theme';
import type { FlipDirection, FlipState, HoverCorner, ViewMode } from '../types/manual';
import { playPageFlipSound } from '../utils/sound';

interface UseFlipbookNavigationOptions {
  totalPages: number;
  viewMode: ViewMode;
  soundEnabled: boolean;
  appRef: RefObject<HTMLDivElement | null>;
  onEscape?: () => void;
}

export function useFlipbookNavigation({
  totalPages,
  viewMode,
  soundEnabled,
  appRef,
  onEscape,
}: UseFlipbookNavigationOptions) {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [hoverCorner, setHoverCorner] = useState<HoverCorner>(null);
  const [zoom, setZoom] = useState<number>(MIN_ZOOM);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) {
        clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const resetNavigation = useCallback(() => {
    if (flipTimeoutRef.current) {
      clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    setCurrentPage(0);
    setFlipState(null);
    setHoverCorner(null);
    setZoom(MIN_ZOOM);
  }, []);

  const triggerFlip = useCallback(
    (targetIndex: number, dir: FlipDirection) => {
      if (flipState) return;
      if (targetIndex < 0 || targetIndex >= totalPages || targetIndex === currentPage) return;

      if (soundEnabled) {
        playPageFlipSound(audioCtxRef);
      }
      setHoverCorner(null);
      setFlipState({ dir, from: currentPage, to: targetIndex, phase: 'start' });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlipState((prev) => (prev ? { ...prev, phase: 'turning' } : null));
        });
      });

      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = setTimeout(() => {
        setCurrentPage(targetIndex);
        setFlipState(null);
      }, FLIP_DURATION_MS);
    },
    [flipState, totalPages, currentPage, soundEnabled]
  );

  const goNext = useCallback(() => {
    if (currentPage >= totalPages - 1) return;
    triggerFlip(currentPage + 1, 'next');
  }, [currentPage, totalPages, triggerFlip]);

  const goPrev = useCallback(() => {
    if (currentPage <= 0) return;
    triggerFlip(currentPage - 1, 'prev');
  }, [currentPage, triggerFlip]);

  const jumpToPage = useCallback(
    (idx: number) => {
      if (idx === currentPage) return;

      if (viewMode === 'scroll') {
        setCurrentPage(idx);
        const el = document.getElementById(`scroll-page-${idx}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        triggerFlip(idx, idx > currentPage ? 'next' : 'prev');
      }
    },
    [currentPage, viewMode, triggerFlip]
  );

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
  }, []);

  const adjustZoomByWheel = useCallback((deltaY: number) => {
    setZoom((z) =>
      Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number((z - deltaY * 0.002).toFixed(2))))
    );
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      appRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, [appRef]);

  // Pintasan keyboard global
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (viewMode === 'flipbook') {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault();
          goNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        } else if (e.key === '+' || e.key === '=') {
          zoomIn();
        } else if (e.key === '-') {
          zoomOut();
        } else if (e.key === '0') {
          resetZoom();
        }
      }

      if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
      if (e.key === 'Escape') {
        onEscape?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, goNext, goPrev, zoomIn, zoomOut, resetZoom, toggleFullscreen, onEscape]);

  return {
    currentPage,
    flipState,
    hoverCorner,
    setHoverCorner,
    zoom,
    isFullscreen,
    goNext,
    goPrev,
    jumpToPage,
    zoomIn,
    zoomOut,
    resetZoom,
    adjustZoomByWheel,
    toggleFullscreen,
    resetNavigation,
  };
}
