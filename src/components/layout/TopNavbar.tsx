import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ScrollText,
  Upload,
  Download,
  Volume2,
  VolumeX,
  Settings,
  Maximize2,
  Minimize2,
  X,
  RotateCcw,
} from 'lucide-react';
import type { SourceMode, ViewMode } from '../../types/manual';
import { JinjjaBadge } from '../branding/JinjjaBadge';
import { NareRackEmblem } from '../branding/NareRackEmblem';

interface TopNavbarProps {
  viewMode: ViewMode;
  splitA3ToA4: boolean;
  soundEnabled: boolean;
  isFullscreen: boolean;
  isRendering: boolean;
  showSettings: boolean;
  sourceMode: SourceMode;
  pdfUrl: string | null;
  fileName: string;
  onViewModeChange: (mode: ViewMode) => void;
  onUploadClick: () => void;
  onToggleSound: () => void;
  onToggleSettings: () => void;
  onCloseSettings: () => void;
  onToggleFullscreen: () => void;
  onToggleSplit: () => void;
  onResetToMainPdf: () => void;
}

const VIEW_TABS: Array<{ id: ViewMode; label: string; icon: typeof BookOpen }> = [
  { id: 'flipbook', label: 'Flipbook 3D', icon: BookOpen },
  { id: 'scroll', label: 'Gulir Halus', icon: ScrollText },
];

export function TopNavbar({
  viewMode,
  splitA3ToA4,
  soundEnabled,
  isFullscreen,
  isRendering,
  showSettings,
  sourceMode,
  pdfUrl,
  fileName,
  onViewModeChange,
  onUploadClick,
  onToggleSound,
  onToggleSettings,
  onCloseSettings,
  onToggleFullscreen,
  onToggleSplit,
  onResetToMainPdf,
}: TopNavbarProps) {
  return (
    <header className="w-full px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 border-b border-[#E1D6C3] bg-[#FAF5EB]/85 backdrop-blur-md z-30 shrink-0">
      {/* Kiri: Identitas Nare Rack + Jinjja! + Badge A3 */}
      <div className="flex items-center gap-2.5 min-w-0">
        <NareRackEmblem className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
        <div className="leading-none min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-black text-sm sm:text-base tracking-tight text-[#2D241E] truncate">
              NARE RACK
            </span>
            <JinjjaBadge size="sm" />
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#6B7D3C]">
              Manual Book
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-[#ECF1DF] text-[#55652E] text-[9px] font-extrabold">
              {splitA3ToA4 ? 'A4 Split' : 'A3 Landscape'}
            </span>
          </div>
        </div>
      </div>

      {/* Tengah: Mode Switcher (Flipbook 3D | Gulir Halus) */}
      <div className="flex items-center bg-[#EAE1D2] p-1 rounded-xl border border-[#D8C9AE]/70">
        {VIEW_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onViewModeChange(tab.id)}
              className={`relative flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                active ? 'text-[#2D241E]' : 'text-[#72665C] hover:text-[#2D241E]'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="nareModePill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-xs border border-[#D8C9AE]/60"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10 text-[#6B7D3C]" />
              <span className="relative z-10 hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Kanan: Unggah PDF, Unduh, Suara, Pengaturan, Fullscreen */}
      <div className="flex items-center gap-1.5 shrink-0 relative">
        <button
          type="button"
          onClick={onUploadClick}
          disabled={isRendering}
          className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl text-xs font-bold bg-[#6B7D3C] hover:bg-[#55652E] text-white shadow-xs transition-colors cursor-pointer disabled:opacity-50"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Unggah PDF</span>
        </button>

        {pdfUrl ? (
          <a
            href={pdfUrl}
            download={fileName}
            title="Unduh PDF"
            className="p-2 rounded-xl bg-white border border-[#D8C9AE] text-[#2D241E] hover:bg-[#F2ECE1] transition-colors"
          >
            <Download className="w-4 h-4" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            title="Cetak / Simpan PDF"
            className="p-2 rounded-xl bg-white border border-[#D8C9AE] text-[#2D241E] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Matikan Suara Kertas' : 'Nyalakan Suara Kertas'}
          className="hidden sm:flex p-2 rounded-xl bg-white border border-[#D8C9AE] text-[#2D241E] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#6B7D3C]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#72665C]" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleSettings}
          title="Pengaturan"
          className={`p-2 rounded-xl border transition-colors cursor-pointer ${
            showSettings
              ? 'bg-[#2D241E] text-white border-[#2D241E]'
              : 'bg-white border-[#D8C9AE] text-[#2D241E] hover:bg-[#F2ECE1]'
          }`}
        >
          <Settings className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title="Layar Penuh (F)"
          className="hidden sm:flex p-2 rounded-xl bg-white border border-[#D8C9AE] text-[#2D241E] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Popover Pengaturan */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-xl border border-[#D8C9AE] p-4 z-50 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#F2ECE1] pb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#72665C]">
                  Pengaturan Manual
                </span>
                <button
                  type="button"
                  onClick={onCloseSettings}
                  aria-label="Tutup Pengaturan"
                  className="p-1 rounded-lg hover:bg-[#F2ECE1] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleSplit}
                disabled={isRendering}
                className="w-full flex items-center justify-between gap-2 text-left py-1 cursor-pointer disabled:opacity-50"
              >
                <div>
                  <div className="text-xs font-bold text-[#2D241E]">
                    Belah A3 → A4 (Opsional)
                  </div>
                  <div className="text-[11px] text-[#72665C]">
                    Default: A3 Landscape Utuh (1.414:1)
                  </div>
                </div>
                <div
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                    splitA3ToA4 ? 'bg-[#6B7D3C]' : 'bg-[#D8C9AE]'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      splitA3ToA4 ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </div>
              </button>

              {sourceMode === 'uploaded' && (
                <button
                  type="button"
                  onClick={() => {
                    onCloseSettings();
                    onResetToMainPdf();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#ECF1DF] hover:bg-[#DFE8CA] text-xs font-bold text-[#55652E] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Kembali ke Manual Utama Nare Rack
                </button>
              )}

              <div className="pt-2 border-t border-[#F2ECE1] text-[10px] text-[#72665C] leading-relaxed">
                Manual utama dimuat otomatis dari{' '}
                <code className="px-1 py-0.5 rounded bg-[#F2ECE1] text-[#2D241E] font-mono">
                  public/NARE RACK - MANUAL BOOK.pdf
                </code>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
