import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
} from 'lucide-react';
import { MAX_ZOOM, MIN_ZOOM } from '../../constants/theme';
import type { ViewMode } from '../../types/manual';

interface BottomDockProps {
  viewMode: ViewMode;
  currentPage: number;
  totalPages: number;
  activePageTitle?: string;
  zoom: number;
  showThumbnails: boolean;
  onPrev: () => void;
  onNext: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onToggleThumbnails: () => void;
}

export function BottomDock({
  viewMode,
  currentPage,
  totalPages,
  activePageTitle,
  zoom,
  showThumbnails,
  onPrev,
  onNext,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onToggleThumbnails,
}: BottomDockProps) {
  return (
    <footer className="w-full pb-3 pt-1 px-4 flex justify-center z-30 shrink-0">
      <div className="flex items-center gap-1 sm:gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#D8C9AE] shadow-[0_12px_32px_-12px_rgba(45,36,30,0.2)] max-w-full overflow-x-auto">
        {viewMode === 'flipbook' && (
          <>
            <button
              type="button"
              onClick={onPrev}
              disabled={currentPage === 0 || totalPages === 0}
              title="Sebelumnya (←)"
              className="p-2 rounded-xl hover:bg-[#F2ECE1] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-1.5">
              <span className="text-xs sm:text-sm font-black text-[#2D241E] font-mono tabular-nums whitespace-nowrap">
                Halaman {totalPages > 0 ? currentPage + 1 : 0} / {totalPages}
              </span>
              {activePageTitle && (
                <span className="hidden md:inline text-xs font-semibold text-[#6B7D3C] border-l border-[#E5D9C3] pl-2 whitespace-nowrap">
                  {activePageTitle}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={currentPage >= totalPages - 1 || totalPages === 0}
              title="Berikutnya (→)"
              className="p-2 rounded-xl hover:bg-[#F2ECE1] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-[#E5D9C3] mx-0.5" />

            <button
              type="button"
              onClick={onZoomOut}
              disabled={zoom <= MIN_ZOOM}
              title="Perkecil (-)"
              className="p-2 rounded-xl hover:bg-[#F2ECE1] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onResetZoom}
              title="Reset Zoom (0)"
              className="px-1.5 py-1 rounded-lg hover:bg-[#F2ECE1] text-xs font-mono font-bold text-[#72665C] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={onZoomIn}
              disabled={zoom >= MAX_ZOOM}
              title="Perbesar (+)"
              className="p-2 rounded-xl hover:bg-[#F2ECE1] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-[#E5D9C3] mx-0.5" />
          </>
        )}

        <button
          type="button"
          onClick={onToggleThumbnails}
          title="Daftar Halaman"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            showThumbnails
              ? 'bg-[#ECF1DF] text-[#55652E]'
              : 'hover:bg-[#F2ECE1] text-[#2D241E]'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span className="hidden sm:inline">Daftar Halaman</span>
        </button>
      </div>
    </footer>
  );
}
