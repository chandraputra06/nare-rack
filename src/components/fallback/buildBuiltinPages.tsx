import { THEME } from '../../constants/theme';
import type { ManualPage } from '../../types/manual';
import { JinjjaBadge } from '../branding/JinjjaBadge';
import { NareRackHeroSvg } from '../branding/NareRackHeroSvg';
import { A3PageShell, StepBadge } from './A3PageShell';

const BEFORE_START_ITEMS = [
  { icon: '📋', badge: '✓', title: 'Cek isi kotak', desc: 'Pastikan seluruh panel, rak, dan baut lengkap.' },
  { icon: '👥', badge: '×2', title: '2 orang', desc: 'Rakit berdua agar panel samping tetap seimbang.' },
  { icon: '⏱️', badge: '30m', title: '±30 menit', desc: 'Estimasi waktu perakitan hingga selesai.' },
  { icon: '🔧', badge: '4mm', title: 'Kunci L + obeng minus', desc: 'Gunakan kunci L 4mm & obeng minus untuk barrel nut.' },
  { icon: '🧺', badge: '✓', title: 'Rakit di alas lunak', desc: 'Gunakan karpet atau kain agar kayu tidak tergores.' },
  { icon: '🚫', badge: '!', title: 'Tanpa bor listrik', desc: 'Putar manual agar ulir & kayu tidak rusak.' },
] as const;

const COMPONENT_PARTS = [
  { code: 'A', name: 'Panel Samping', qty: '×2', kind: 'panel' },
  { code: 'B', name: 'Rak Gelombang', qty: '×3', kind: 'shelf' },
  { code: 'C', name: 'Kaki Bola', qty: '×4', kind: 'ball' },
  { code: 'D', name: 'Aksen Merah', qty: '×6', kind: 'pill' },
] as const;

const CARE_ITEMS = [
  { icon: '⚖️', text: 'Maks. 20 kg/rak' },
  { icon: '🚫', text: 'Jangan dipanjat' },
  { icon: '✋', text: 'Jangan angkat dari aksen' },
  { icon: '🧽', text: 'Lap kain lembap' },
  { icon: '💧', text: 'Hindari air' },
  { icon: '📅', text: 'Cek baut tiap 3 bulan' },
] as const;

/**
 * Edisi cadangan (fallback) 9 halaman A3 Landscape apabila file PDF utama gagal dimuat.
 */
export function buildBuiltinManualPages(): ManualPage[] {
  return [
    {
      id: 'nare-a3-1',
      title: 'Cover — Nare Rack',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={1} hideFooter>
          <div className="flex-1 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-6 flex flex-col justify-between h-full py-2 pl-2">
              <div>
                <div className="flex items-center gap-2">
                  <JinjjaBadge size="lg" />
                  <span className="text-[#C83E2B] font-black text-base">!!</span>
                </div>
                <div className="mt-5">
                  <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[0.95] text-[#2D241E]">
                    NARE
                    <br />
                    <span className="text-[#6B7D3C]">RACK</span>
                  </h1>
                  <div className="mt-3 inline-flex items-center gap-2">
                    <span className="h-1 w-10 rounded-full bg-[#C83E2B]" />
                    <p className="text-sm sm:text-lg font-bold text-[#72665C]">
                      Panduan Perakitan
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-4">
                <span className="px-3 py-1.5 rounded-full bg-white border-2 border-[#D8C9AE] text-xs sm:text-sm font-extrabold text-[#2D241E] shadow-xs">
                  👥 2 Orang
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white border-2 border-[#D8C9AE] text-xs sm:text-sm font-extrabold text-[#2D241E] shadow-xs">
                  ⏱ ±30&apos;
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#ECF1DF] border-2 border-[#6B7D3C]/40 text-xs sm:text-sm font-extrabold text-[#55652E]">
                  📐 94 × 48 × 120 cm
                </span>
              </div>
            </div>

            <div className="col-span-6 flex items-center justify-center">
              <NareRackHeroSvg className="w-[82%] max-w-[340px] h-auto drop-shadow-md" />
            </div>
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-2',
      title: 'Sebelum Mulai',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={2}>
          <div className="mb-3">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-[#2D241E]">
              Sebelum Mulai
            </h2>
            <div className="h-1 w-12 rounded-full bg-[#C83E2B] mt-1.5" />
          </div>
          <div className="flex-1 grid grid-cols-3 gap-3 sm:gap-4 items-stretch">
            {BEFORE_START_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/90 rounded-2xl border-2 border-[#D8C9AE] p-3 sm:p-4 flex flex-col justify-between shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <span className="text-2xl sm:text-3xl">{item.icon}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#ECF1DF] text-[#55652E]">
                    {item.badge}
                  </span>
                </div>
                <div className="mt-2">
                  <div className="text-xs sm:text-sm font-extrabold text-[#2D241E]">
                    {item.title}
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#72665C] mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-3',
      title: 'Komponen',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={3}>
          <div className="mb-3">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-[#2D241E]">
              Komponen
            </h2>
            <div className="h-1 w-12 rounded-full bg-[#6B7D3C] mt-1.5" />
          </div>
          <div className="flex-1 grid grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {COMPONENT_PARTS.map((part) => (
              <div
                key={part.code}
                className="bg-white/95 rounded-2xl border-2 border-[#D8C9AE] p-3 sm:p-4 flex flex-col justify-between items-center text-center"
              >
                <div className="w-full flex items-center justify-between">
                  <span className="w-7 h-7 rounded-lg bg-[#2D241E] text-white font-black text-xs flex items-center justify-center">
                    {part.code}
                  </span>
                  <span className="text-sm sm:text-base font-black text-[#C83E2B] font-mono">
                    {part.qty}
                  </span>
                </div>
                <div className="my-auto py-3 flex items-center justify-center">
                  {part.kind === 'panel' && (
                    <div className="w-12 h-24 rounded-full bg-[#E8DEC8] border-[2.5px] border-[#2D241E] flex flex-col justify-evenly items-center py-2">
                      <span className="w-7 h-1.5 rounded-full bg-[#C9B799]" />
                      <span className="w-7 h-1.5 rounded-full bg-[#C9B799]" />
                      <span className="w-7 h-1.5 rounded-full bg-[#C9B799]" />
                    </div>
                  )}
                  {part.kind === 'shelf' && (
                    <div className="w-24 h-10 rounded-xl bg-[#6B7D3C] border-[2.5px] border-[#2D241E] shadow-inner" />
                  )}
                  {part.kind === 'ball' && (
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-4 bg-[#D8C9AE] border-x-2 border-t-2 border-[#2D241E] rounded-t" />
                      <div className="w-12 h-12 rounded-full bg-[#C83E2B] border-[2.5px] border-[#2D241E]" />
                    </div>
                  )}
                  {part.kind === 'pill' && (
                    <div className="w-20 h-6 rounded-full bg-[#C83E2B] border-[2.5px] border-[#2D241E]" />
                  )}
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-[#2D241E]">
                  {part.name}
                </div>
              </div>
            ))}
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-4',
      title: 'Hardware 1:1',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={4}>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-3xl font-black tracking-tight text-[#2D241E]">
                Hardware 1:1
              </h2>
              <div className="h-1 w-12 rounded-full bg-[#C9A754] mt-1.5" />
            </div>
            <span className="px-3 py-1 rounded-full bg-[#ECF1DF] text-[#55652E] text-xs font-bold">
              Skala Aktual
            </span>
          </div>

          <div className="flex-1 grid grid-cols-3 gap-3 sm:gap-4 items-stretch">
            <div className="bg-white/95 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md bg-[#2D241E] text-white text-xs font-black">
                  H1
                </span>
                <span className="text-sm font-black text-[#C83E2B] font-mono">×12 +1</span>
              </div>
              <div className="my-auto flex items-center justify-center py-4">
                <div className="flex items-center">
                  <div className="w-3 h-7 rounded-sm bg-slate-300 border-2 border-[#2D241E]" />
                  <div className="w-28 h-2.5 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-400 border-y-2 border-r-2 border-[#2D241E]" />
                </div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Baut M6×120</div>
                <div className="text-[11px] text-[#72665C]">Baut pengunci utama</div>
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md bg-[#2D241E] text-white text-xs font-black">
                  H2
                </span>
                <span className="text-sm font-black text-[#C83E2B] font-mono">×12 +1</span>
              </div>
              <div className="my-auto flex items-center justify-center py-4">
                <div className="w-16 h-9 rounded-md bg-slate-200 border-2 border-[#2D241E] flex items-center justify-center relative">
                  <div className="w-4 h-4 rounded-full bg-[#2D241E]" />
                  <div className="absolute left-0 w-2.5 h-1 bg-[#2D241E]" />
                </div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Barrel Nut M6</div>
                <div className="text-[11px] text-[#72665C]">φ10×20 mm</div>
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md bg-[#C9A754] text-[#2D241E] text-xs font-black">
                  T1
                </span>
                <span className="text-sm font-black text-[#6B7D3C] font-mono">×1</span>
              </div>
              <div className="my-auto flex items-center justify-center py-2">
                <svg viewBox="0 0 60 60" className="w-16 h-16" fill="none">
                  <path
                    d="M18 8V46H46V52H14C12.5 52 12 51 12 49V8H18Z"
                    fill={THEME.brass}
                    stroke={THEME.ink}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Kunci L 4 mm</div>
                <div className="text-[11px] text-[#72665C]">Termasuk dalam paket</div>
              </div>
            </div>
          </div>

          <div className="mt-3 bg-white/90 rounded-xl border-2 border-[#D8C9AE] px-4 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-[#72665C] mb-1">
              <span>Cek skala cetak</span>
              <span>cm</span>
            </div>
            <div className="relative h-6 border-t-2 border-[#2D241E] flex justify-between items-start">
              {Array.from({ length: 11 }).map((_, cm) => (
                <div key={cm} className="flex flex-col items-center">
                  <div className={`w-0.5 bg-[#2D241E] ${cm % 5 === 0 ? 'h-3.5' : 'h-2'}`} />
                  {cm % 5 === 0 && (
                    <span className="text-[10px] font-mono font-bold mt-0.5">{cm}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-5',
      title: 'Langkah 1 & 2',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={5}>
          <div className="flex-1 grid grid-cols-2 gap-4 items-stretch">
            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <StepBadge num={1} />
                  <div>
                    <div className="text-xs sm:text-sm font-black">Pasang Kaki Bola</div>
                    <div className="text-[10px] text-[#72665C]">C ×4 • Panel A ×2</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#2D241E] text-white text-[10px] font-black">
                  ×2
                </span>
              </div>
              <div className="my-auto flex items-center justify-center py-2">
                <svg viewBox="0 0 180 120" className="w-44 h-30" fill="none">
                  <rect x="62" y="8" width="56" height="72" rx="22" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.8" />
                  <circle cx="75" cy="104" r="10" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.5" />
                  <circle cx="105" cy="104" r="10" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.5" />
                  <path d="M75 91V82M75 82L71 86M75 82L79 86" stroke={THEME.terracotta} strokeWidth="2.6" strokeLinecap="round" />
                  <path d="M105 91V82M105 82L101 86M105 82L109 86" stroke={THEME.terracotta} strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Putar 2 kaki bola merah ke bagian bawah setiap panel samping hingga rapat.
              </p>
            </div>

            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <StepBadge num={2} />
                  <div>
                    <div className="text-xs sm:text-sm font-black">Pasang Barrel Nut</div>
                    <div className="text-[10px] text-[#72665C]">Rak B ×3 • H2 ×12</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#2D241E] text-white text-[10px] font-black">
                  ×3
                </span>
              </div>
              <div className="my-auto flex items-center justify-center gap-4 py-2">
                <svg viewBox="0 0 180 90" className="w-44 h-24" fill="none">
                  <rect x="14" y="42" width="152" height="32" rx="7" fill={THEME.olive} stroke={THEME.ink} strokeWidth="2.6" />
                  {[42, 138].map((x) => (
                    <g key={x}>
                      <circle cx={x} cy="58" r="4.5" fill={THEME.ink} />
                      <rect x={x - 4} y="10" width="8" height="12" rx="2" fill="#CBD5E1" stroke={THEME.ink} strokeWidth="2" />
                      <path d={`M${x} 26V37M${x} 37L${x - 4} 33M${x} 37L${x + 4} 33`} stroke={THEME.terracotta} strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                  ))}
                </svg>
                <div className="w-16 h-16 rounded-full bg-[#6B7D3C] border-[3px] border-[#2D241E] flex flex-col items-center justify-center shrink-0 shadow-md">
                  <div className="w-5 h-5 rounded-full bg-slate-200 border border-[#2D241E] flex items-center justify-center">
                    <div className="w-full h-0.5 bg-[#2D241E] -rotate-45" />
                  </div>
                  <span className="text-[8px] font-bold text-white mt-1">Arah celah</span>
                </div>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Masukkan 4 barrel nut per rak. Pastikan garis celah menghadap lurus ke lubang samping.
              </p>
            </div>
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-6',
      title: 'Langkah 3 & 4',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={6}>
          <div className="flex-1 grid grid-cols-2 gap-4 items-stretch">
            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <StepBadge num={3} />
                  <div>
                    <div className="text-xs sm:text-sm font-black">Pasang Rak Bawah</div>
                    <div className="text-[10px] text-[#72665C]">Panel ×1 • Rak ×1 • H1 ×2</div>
                  </div>
                </div>
                <span className="text-base">👥</span>
              </div>
              <div className="my-auto flex items-center justify-center py-2">
                <svg viewBox="0 0 210 120" className="w-52 h-28" fill="none">
                  <rect x="28" y="10" width="30" height="94" rx="12" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.5" />
                  <rect x="82" y="72" width="110" height="22" rx="6" fill={THEME.olive} stroke={THEME.ink} strokeWidth="2.5" />
                  <path d="M76 83H62M62 83L67 78M62 83L67 88" stroke={THEME.terracotta} strokeWidth="2.8" strokeLinecap="round" />
                  <line x1="6" y1="83" x2="24" y2="83" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="35" cy="110" r="6" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
                  <circle cx="51" cy="110" r="6" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
                </svg>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Masukkan 2 baut H1 dari alur luar panel ke rak bawah (kencangkan 70% dulu).
              </p>
            </div>

            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2.5">
                <StepBadge num={4} />
                <div>
                  <div className="text-xs sm:text-sm font-black">Pasang Rak Tengah & Atas</div>
                  <div className="text-[10px] text-[#72665C]">Rak ×2 • H1 ×4</div>
                </div>
              </div>
              <div className="my-auto flex items-center justify-center py-2">
                <svg viewBox="0 0 210 125" className="w-52 h-30" fill="none">
                  <rect x="28" y="8" width="30" height="100" rx="12" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.5" />
                  {[22, 54].map((y) => (
                    <g key={y}>
                      <rect x="82" y={y} width="110" height="20" rx="6" fill={THEME.olive} stroke={THEME.ink} strokeWidth="2.4" />
                      <path d={`M76 ${y + 10}H62M62 ${y + 10}L67 ${y + 5}M62 ${y + 10}L67 ${y + 15}`} stroke={THEME.terracotta} strokeWidth="2.6" strokeLinecap="round" />
                      <line x1="6" y1={y + 10} x2="24" y2={y + 10} stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
                    </g>
                  ))}
                  <rect x="58" y="84" width="110" height="20" rx="6" fill={THEME.olive} fillOpacity="0.45" stroke={THEME.ink} strokeOpacity="0.4" strokeWidth="2" />
                  <circle cx="35" cy="114" r="6" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
                  <circle cx="51" cy="114" r="6" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2" />
                </svg>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Ulangi langkah yang sama untuk rak tengah dan rak atas dengan 4 baut H1.
              </p>
            </div>
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-7',
      title: 'Langkah 5 & 6',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={7}>
          <div className="flex-1 grid grid-cols-2 gap-4 items-stretch">
            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <StepBadge num={5} />
                  <div>
                    <div className="text-xs sm:text-sm font-black">Pasang Panel Kanan</div>
                    <div className="text-[10px] text-[#72665C]">Panel ×1 • H1 ×6</div>
                  </div>
                </div>
                <span className="text-base">👥</span>
              </div>
              <div className="my-auto flex items-center justify-center py-2">
                <svg viewBox="0 0 210 120" className="w-52 h-28" fill="none">
                  <rect x="20" y="12" width="26" height="92" rx="10" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.2" />
                  {[24, 52, 80].map((y) => (
                    <rect key={y} x="46" y={y} width="96" height="16" rx="4" fill={THEME.olive} stroke={THEME.ink} strokeWidth="2" />
                  ))}
                  <rect x="160" y="12" width="26" height="92" rx="10" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.6" />
                  <path d="M156 58H144M144 58L149 53M144 58L149 63" stroke={THEME.terracotta} strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Sejajarkan ketiga ujung rak ke panel kanan, lalu masukkan 6 baut H1 yang tersisa.
              </p>
            </div>

            <div className="bg-white/80 rounded-2xl border-2 border-[#D8C9AE] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2.5">
                <StepBadge num={6} />
                <div>
                  <div className="text-xs sm:text-sm font-black">Kencangkan Semua Baut</div>
                  <div className="text-[10px] text-[#72665C]">Kunci L T1 ×1 • Baut ×12</div>
                </div>
              </div>
              <div className="my-auto flex items-center justify-center gap-4 py-2">
                <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
                  <path
                    d="M28 16V56H58V64H22C20.5 64 20 63 20 61V16H28Z"
                    fill={THEME.brass}
                    stroke={THEME.ink}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <path d="M40 16 A14 14 0 1 1 54 30" stroke={THEME.terracotta} strokeWidth="3" strokeLinecap="round" />
                </svg>
                <div className="rounded-xl bg-[#FBEAE7] border border-[#C83E2B]/30 p-3 max-w-[160px]">
                  <div className="text-[11px] font-black text-[#C83E2B]">Perhatian!</div>
                  <p className="text-[10px] text-[#2D241E] mt-0.5 leading-snug">
                    Kencangkan merata kiri & kanan. Jangan terlalu kencang agar kayu tetap awet.
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#72665C]">
                Putar searah jarum jam menggunakan Kunci L 4mm hingga seluruh rangka kokoh.
              </p>
            </div>
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-8',
      title: 'Langkah 7 — Aksen Merah',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={8}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <StepBadge num={7} />
              <div>
                <h2 className="text-lg sm:text-2xl font-black text-[#2D241E]">
                  Pasang Aksen Merah (×6)
                </h2>
                <p className="text-[11px] text-[#72665C]">
                  ×3 sisi kiri & ×3 sisi kanan untuk menutup alur baut
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-4 items-center">
            {['Sisi Kiri (×3)', 'Sisi Kanan (×3)'].map((label, side) => (
              <div
                key={side}
                className="bg-white/85 rounded-2xl border-2 border-[#D8C9AE] p-4 h-full flex flex-col items-center justify-between"
              >
                <span className="px-2.5 py-0.5 rounded-full bg-[#2D241E] text-white text-[10px] font-black">
                  {label}
                </span>
                <svg viewBox="0 0 180 120" className="w-44 h-28 my-2" fill="none">
                  <rect x="68" y="10" width="44" height="100" rx="16" fill={THEME.birch} stroke={THEME.ink} strokeWidth="2.6" />
                  {[28, 56, 84].map((y) => (
                    <g key={y}>
                      <rect x="76" y={y} width="28" height="8" rx="4" fill="#D8C9AE" />
                      {side === 0 ? (
                        <>
                          <rect x="14" y={y - 1} width="28" height="10" rx="5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.2" />
                          <path d={`M47 ${y + 4}H62M62 ${y + 4}L57 ${y}M62 ${y + 4}L57 ${y + 8}`} stroke={THEME.terracotta} strokeWidth="2.4" strokeLinecap="round" />
                        </>
                      ) : (
                        <>
                          <rect x="138" y={y - 1} width="28" height="10" rx="5" fill={THEME.terracotta} stroke={THEME.ink} strokeWidth="2.2" />
                          <path d={`M133 ${y + 4}H118M118 ${y + 4}L123 ${y}M118 ${y + 4}L123 ${y + 8}`} stroke={THEME.terracotta} strokeWidth="2.4" strokeLinecap="round" />
                        </>
                      )}
                    </g>
                  ))}
                </svg>
                <span className="text-[11px] font-semibold text-[#72665C]">
                  Tekan hingga pas dan rata
                </span>
              </div>
            ))}
          </div>
        </A3PageShell>
      ),
    },
    {
      id: 'nare-a3-9',
      title: 'Selesai! — Perawatan',
      width: 1414,
      height: 1000,
      render: () => (
        <A3PageShell pageNum={9}>
          <div className="flex-1 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-5 flex flex-col items-center justify-center">
              <div className="text-2xl sm:text-3xl font-black text-[#6B7D3C] mb-2">
                Selesai! 🎉
              </div>
              <NareRackHeroSvg className="w-48 sm:w-56 h-auto" />
            </div>

            <div className="col-span-7 grid grid-cols-2 gap-2.5 sm:gap-3">
              {CARE_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/95 rounded-2xl border-2 border-[#D8C9AE] p-3 flex items-center gap-2.5 shadow-xs"
                >
                  <span className="text-xl sm:text-2xl shrink-0">{item.icon}</span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#2D241E] leading-tight">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </A3PageShell>
      ),
    },
  ];
}
