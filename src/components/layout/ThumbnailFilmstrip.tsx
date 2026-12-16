import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { A3_ASPECT } from '../../constants/theme';
import type { ManualPage } from '../../types/manual';

interface ThumbnailFilmstripProps {
  isOpen: boolean;
  pages: ManualPage[];
  currentPage: number;
  onSelectPage: (index: number) => void;
  onClose: () => void;
}

export function ThumbnailFilmstrip({
  isOpen,
  pages,
  currentPage,
  onSelectPage,
  onClose,
}: ThumbnailFilmstripProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="w-full px-4 pb-2 z-30 shrink-0"
        >
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl border border-[#D8C9AE] shadow-xl p-3">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#72665C]">
                Lompat ke Halaman ({pages.length})
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Daftar Halaman"
                className="p-1 rounded-lg hover:bg-[#F2ECE1] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {pages.map((page, idx) => {
                const isActive = idx === currentPage;
                return (
                  <button
                    key={page.id || idx}
                    type="button"
                    onClick={() => onSelectPage(idx)}
                    className="relative shrink-0 flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <div
                      className={`w-28 rounded-lg overflow-hidden bg-[#FAF5EB] border-2 transition-all ${
                        isActive
                          ? 'border-[#6B7D3C] shadow-sm'
                          : 'border-[#D8C9AE] group-hover:border-[#6B7D3C]/60'
                      }`}
                      style={{ aspectRatio: `${A3_ASPECT}` }}
                    >
                      {page.src ? (
                        <img
                          src={page.src}
                          alt={page.title}
                          className="w-full h-full object-contain bg-white"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-1.5 text-center">
                          <span className="text-xs font-black text-[#6B7D3C] font-mono">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[9px] font-bold text-[#72665C] line-clamp-1">
                            {page.isLoading ? 'Memuat...' : page.title}
                          </span>
                        </div>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold ${
                        isActive ? 'text-[#6B7D3C]' : 'text-[#72665C]'
                      }`}
                    >
                      Hal {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
