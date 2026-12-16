import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, FileText, Upload, X } from 'lucide-react';
import type { SourceMode } from '../../types/manual';
import { NareRackEmblem } from '../branding/NareRackEmblem';

interface StatusPillProps {
  visible: boolean;
  sourceMode: SourceMode;
  fileName: string;
  splitA3ToA4: boolean;
  isBackgroundRendering: boolean;
  renderProgress: number;
  onUploadClick: () => void;
  onDismiss: () => void;
}

export function StatusPill({
  visible,
  sourceMode,
  fileName,
  splitA3ToA4,
  isBackgroundRendering,
  renderProgress,
  onUploadClick,
  onDismiss,
}: StatusPillProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mx-auto mt-2 px-3 py-1 rounded-full bg-white/90 border border-[#D8C9AE] shadow-xs flex items-center gap-2 text-[11px] text-[#72665C] z-20"
        >
          <FileText className="w-3.5 h-3.5 text-[#6B7D3C] shrink-0" />
          <span>
            {sourceMode === 'main-pdf' && (
              <>
                Menampilkan <strong className="text-[#2D241E]">{fileName}</strong> (
                {splitA3ToA4 ? 'A4 Split' : 'A3'})
                {isBackgroundRendering && (
                  <span className="ml-1.5 text-[#6B7D3C] font-bold">
                    • Menyiapkan halaman ({renderProgress}%)
                  </span>
                )}
              </>
            )}
            {sourceMode === 'uploaded' && (
              <>
                File diunggah: <strong className="text-[#2D241E]">{fileName}</strong>
                {isBackgroundRendering && (
                  <span className="ml-1.5 text-[#6B7D3C] font-bold">
                    • ({renderProgress}%)
                  </span>
                )}
              </>
            )}
            {sourceMode === 'builtin' && (
              <>
                Edisi Bawaan <strong className="text-[#2D241E]">Nare Rack A3</strong> — klik{' '}
                <button
                  type="button"
                  onClick={onUploadClick}
                  className="underline font-bold text-[#6B7D3C] hover:text-[#55652E] cursor-pointer"
                >
                  Unggah PDF
                </button>{' '}
                untuk membuka file milikmu
              </>
            )}
          </span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup pemberitahuan"
            className="p-0.5 rounded-full hover:bg-[#F2ECE1] cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ErrorBannerProps {
  message: string;
  onDismiss: () => void;
}

export function ErrorBanner({ message, onDismiss }: ErrorBannerProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mx-auto mt-2 px-4 py-2 rounded-xl bg-[#FBEAE7] border border-[#C83E2B]/30 text-[#C83E2B] text-xs font-semibold flex items-center gap-2 z-30 shadow-xs"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Tutup pesan galat"
            className="p-0.5 rounded-lg hover:bg-[#C83E2B]/10 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface DragDropOverlayProps {
  visible: boolean;
}

export function DragDropOverlay({ visible }: DragDropOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-4 rounded-3xl border-2 border-dashed border-[#6B7D3C] bg-[#FAF5EB]/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-3 pointer-events-none"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#ECF1DF] flex items-center justify-center text-[#6B7D3C]">
            <Upload className="w-7 h-7" />
          </div>
          <div className="text-center">
            <p className="text-base font-black text-[#2D241E]">
              Lepaskan file PDF di sini
            </p>
            <p className="text-xs text-[#72665C] mt-0.5">
              Mendukung format A3 Landscape utuh maupun belah A4
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface LoadingOverlayProps {
  visible: boolean;
  status: string;
  progress: number;
}

export function LoadingOverlay({ visible, status, progress }: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#F2ECE1]/90 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-4 px-6"
        >
          <NareRackEmblem className="w-12 h-12 animate-pulse" />
          <div className="w-full max-w-xs space-y-2 text-center">
            <p className="text-xs font-extrabold text-[#2D241E]">
              {status || 'Memuat NARE RACK - MANUAL BOOK.pdf...'}
            </p>
            <div className="w-full h-2 rounded-full bg-[#E5D9C3] overflow-hidden">
              <motion.div
                className="h-full bg-[#6B7D3C] rounded-full"
                initial={{ width: '10%' }}
                animate={{ width: `${Math.max(10, progress)}%` }}
                transition={{ ease: 'easeOut', duration: 0.25 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
