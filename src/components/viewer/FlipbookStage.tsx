import { useRef } from 'react';
import type { RefObject } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Move } from 'lucide-react';
import { FLIP_DURATION_MS } from '../../constants/theme';
import type { FlipState, HoverCorner, ManualPage, StageSize } from '../../types/manual';
import { HalfPage } from './PageContent';

interface FlipbookStageProps {
  pages: ManualPage[];
  currentPage: number;
  flipState: FlipState | null;
  hoverCorner: HoverCorner;
  zoom: number;
  sheetDimensions: StageSize;
  stageRef: RefObject<HTMLElement | null>;
  onHoverCornerChange: (corner: HoverCorner) => void;
  onPrev: () => void;
  onNext: () => void;
  onWheelZoom: (deltaY: number) => void;
}

export function FlipbookStage({
  pages,
  currentPage,
  flipState,
  hoverCorner,
  zoom,
  sheetDimensions,
  stageRef,
  onHoverCornerChange,
  onPrev,
  onNext,
  onWheelZoom,
}: FlipbookStageProps) {
  const touchStartXRef = useRef<number | null>(null);

  if (pages.length === 0) return null;

  // Halaman statis di sisi kiri & kanan saat idle maupun saat membalik
  const leftBasePage =
    flipState && flipState.dir === 'prev' ? pages[flipState.to] : pages[currentPage];
  const rightBasePage =
    flipState && flipState.dir === 'next' ? pages[flipState.to] : pages[currentPage];

  // Sisi depan & belakang dari lembar kertas yang sedang membalik 180 derajat
  const turningFrontPage = flipState
    ? flipState.dir === 'next'
      ? pages[flipState.from]
      : pages[flipState.to]
    : null;
  const turningBackPage = flipState
    ? flipState.dir === 'next'
      ? pages[flipState.to]
      : pages[flipState.from]
    : null;

  // Sudut rotasi Y lembar kertas yang sedang membalik
  const turningRotateY = flipState
    ? flipState.dir === 'next'
      ? flipState.phase === 'turning'
        ? -180
        : 0
      : flipState.phase === 'turning'
        ? 0
        : -180
    : 0;

  const isPrevDisabled = currentPage === 0 || Boolean(flipState);
  const isNextDisabled = currentPage >= pages.length - 1 || Boolean(flipState);

  return (
    <div
      className="w-full h-full flex items-center justify-center relative"
      style={{ perspective: '2400px' }}
      onWheel={(e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onWheelZoom(e.deltaY);
        }
      }}
      onPointerDown={(e) => {
        if (zoom === 1) touchStartXRef.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (zoom === 1 && touchStartXRef.current !== null) {
          const dx = e.clientX - touchStartXRef.current;
          touchStartXRef.current = null;
          if (dx < -55) onNext();
          else if (dx > 55) onPrev();
        }
      }}
    >
      {/* Panah Kiri */}
      <button
        type="button"
        onClick={onPrev}
        disabled={isPrevDisabled}
        aria-label="Halaman Sebelumnya"
        className={`hidden sm:flex absolute left-4 lg:left-8 z-30 w-11 h-11 rounded-full bg-white/95 border border-[#D8C9AE] shadow-md items-center justify-center text-[#2D241E] transition-all cursor-pointer ${
          isPrevDisabled
            ? 'opacity-25 cursor-not-allowed'
            : 'hover:bg-white hover:scale-105 active:scale-95'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Kontainer Zoom & Pan Buku 3D */}
      <motion.div
        animate={{ scale: zoom }}
        transition={{ type: 'spring', stiffness: 240, damping: 28 }}
        drag={zoom > 1}
        dragConstraints={stageRef}
        dragElastic={0.12}
        className={`relative flex items-center justify-center ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        style={{
          width: `${sheetDimensions.width}px`,
          height: `${sheetDimensions.height}px`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Efek Tumpukan Kertas Tebal Kiri & Kanan Buku */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            boxShadow:
              '0 30px 65px -18px rgba(45, 36, 30, 0.34), -5px 4px 0 -1px #EFE7D8, -5px 4px 0 0 #D8C9AE, 5px 4px 0 -1px #EFE7D8, 5px 4px 0 0 #D8C9AE, -9px 8px 0 -2px #E5DAC6, -9px 8px 0 -1px #CFC0A4, 9px 8px 0 -2px #E5DAC6, 9px 8px 0 -1px #CFC0A4',
          }}
        />

        {/* Buku Utuh: Setengah Kiri + Setengah Kanan */}
        <div
          className="relative w-full h-full flex rounded-xl overflow-visible bg-[#FAF5EB] border border-[#D8C9AE]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Sisi Kiri Statis */}
          <div className="relative w-1/2 h-full rounded-l-xl overflow-hidden">
            <HalfPage page={leftBasePage} side="left" />

            {flipState && flipState.dir === 'next' && (
              <div
                className="absolute inset-0 pointer-events-none transition-opacity"
                style={{
                  transitionDuration: `${FLIP_DURATION_MS}ms`,
                  opacity: flipState.phase === 'turning' ? 0.16 : 0,
                  background:
                    'linear-gradient(90deg, rgba(45,36,30,0) 30%, rgba(45,36,30,0.35) 100%)',
                }}
              />
            )}

            {zoom === 1 && currentPage > 0 && !flipState && (
              <div
                className="absolute bottom-0 left-0 pointer-events-none transition-all duration-300"
                style={{
                  width: hoverCorner === 'left' ? '34px' : '0px',
                  height: hoverCorner === 'left' ? '34px' : '0px',
                  background:
                    'linear-gradient(45deg, #E8DEC8 48%, rgba(45,36,30,0.18) 50%, transparent 54%)',
                  borderTopRightRadius: '6px',
                }}
              />
            )}

            {zoom === 1 && (
              <button
                type="button"
                onClick={onPrev}
                disabled={isPrevDisabled}
                onMouseEnter={() => onHoverCornerChange('left')}
                onMouseLeave={() => onHoverCornerChange(null)}
                aria-label="Halaman Sebelumnya"
                className="absolute inset-0 bg-transparent cursor-pointer focus:outline-none disabled:cursor-default"
              />
            )}
          </div>

          {/* Sisi Kanan Statis */}
          <div className="relative w-1/2 h-full rounded-r-xl overflow-hidden">
            <HalfPage page={rightBasePage} side="right" />

            {flipState && flipState.dir === 'next' && (
              <div
                className="absolute inset-0 pointer-events-none transition-opacity"
                style={{
                  transitionDuration: `${FLIP_DURATION_MS}ms`,
                  opacity: flipState.phase === 'turning' ? 0 : 0.22,
                  background:
                    'linear-gradient(90deg, rgba(45,36,30,0.38) 0%, rgba(45,36,30,0) 65%)',
                }}
              />
            )}

            {zoom === 1 && currentPage < pages.length - 1 && !flipState && (
              <div
                className="absolute bottom-0 right-0 pointer-events-none transition-all duration-300"
                style={{
                  width: hoverCorner === 'right' ? '34px' : '0px',
                  height: hoverCorner === 'right' ? '34px' : '0px',
                  background:
                    'linear-gradient(315deg, #E8DEC8 48%, rgba(45,36,30,0.18) 50%, transparent 54%)',
                  borderTopLeftRadius: '6px',
                }}
              />
            )}

            {zoom === 1 && (
              <button
                type="button"
                onClick={onNext}
                disabled={isNextDisabled}
                onMouseEnter={() => onHoverCornerChange('right')}
                onMouseLeave={() => onHoverCornerChange(null)}
                aria-label="Halaman Berikutnya"
                className="absolute inset-0 bg-transparent cursor-pointer focus:outline-none disabled:cursor-default"
              />
            )}
          </div>

          {/* Lembar Kertas 3D yang Sedang Membalik 180° di Tengah Spine */}
          {flipState && (
            <div
              className="absolute top-0 left-1/2 w-1/2 h-full z-20 pointer-events-none"
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                transform: `rotateY(${turningRotateY}deg)`,
                transition: `transform ${FLIP_DURATION_MS}ms cubic-bezier(0.645, 0.045, 0.355, 1)`,
              }}
            >
              {/* Sisi Depan Lembar (Menghadap Kanan) */}
              <div
                className="absolute inset-0 rounded-r-xl overflow-hidden border-r border-[#D8C9AE]"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <HalfPage page={turningFrontPage} side="right" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity"
                  style={{
                    transitionDuration: `${FLIP_DURATION_MS}ms`,
                    opacity: flipState.phase === 'turning' ? 0.24 : 0,
                    background:
                      'linear-gradient(90deg, rgba(45,36,30,0.28) 0%, rgba(255,255,255,0.22) 35%, rgba(45,36,30,0.1) 100%)',
                  }}
                />
              </div>

              {/* Sisi Belakang Lembar (Menghadap Kiri setelah berputar 180°) */}
              <div
                className="absolute inset-0 rounded-l-xl overflow-hidden border-l border-[#D8C9AE]"
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <HalfPage page={turningBackPage} side="left" />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity"
                  style={{
                    transitionDuration: `${FLIP_DURATION_MS}ms`,
                    opacity: flipState.phase === 'turning' ? 0 : 0.24,
                    background:
                      'linear-gradient(270deg, rgba(45,36,30,0.28) 0%, rgba(255,255,255,0.2) 35%, rgba(45,36,30,0.08) 100%)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Garis Punggung Buku (Center Spine Seam) */}
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] z-30 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(45,36,30,0.08) 0%, rgba(45,36,30,0.2) 50%, rgba(45,36,30,0.08) 100%)',
            }}
          />
        </div>

        {/* Indikator Pan saat Zoom Aktif */}
        {zoom > 1 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#2D241E]/80 text-white text-[10px] font-bold flex items-center gap-1 pointer-events-none z-30">
            <Move className="w-3 h-3" /> Geser untuk melihat detail
          </div>
        )}
      </motion.div>

      {/* Panah Kanan */}
      <button
        type="button"
        onClick={onNext}
        disabled={isNextDisabled}
        aria-label="Halaman Berikutnya"
        className={`hidden sm:flex absolute right-4 lg:right-8 z-30 w-11 h-11 rounded-full bg-white/95 border border-[#D8C9AE] shadow-md items-center justify-center text-[#2D241E] transition-all cursor-pointer ${
          isNextDisabled
            ? 'opacity-25 cursor-not-allowed'
            : 'hover:bg-white hover:scale-105 active:scale-95'
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
