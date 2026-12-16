import type { ManualPage } from '../../types/manual';
import { NareRackEmblem } from '../branding/NareRackEmblem';

interface PageContentProps {
  page?: ManualPage | null;
}

export function PageContent({ page }: PageContentProps) {
  if (!page) return null;

  if (page.isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#FAF5EB] text-[#72665C]">
        <NareRackEmblem className="w-10 h-10 animate-pulse opacity-70" />
        <span className="text-xs font-bold tracking-wide">Memuat {page.title}...</span>
      </div>
    );
  }

  if (page.render) {
    return <>{page.render()}</>;
  }

  if (!page.src) return null;

  return (
    <img
      src={page.src}
      alt={page.title}
      className="w-full h-full object-contain bg-white pointer-events-none"
      draggable={false}
    />
  );
}

interface HalfPageProps {
  page?: ManualPage | null;
  side: 'left' | 'right';
}

/**
 * Merender separuh kiri atau kanan dari halaman A3 utuh dengan presisi piksel
 * agar sambungan di tengah buku (spine) menyatu sempurna tanpa celah.
 */
export function HalfPage({ page, side }: HalfPageProps) {
  if (!page) return null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#FAF5EB]">
      <div
        className="absolute top-0 h-full"
        style={{
          width: '200%',
          left: side === 'left' ? '0%' : '-100%',
        }}
      >
        <PageContent page={page} />
      </div>

      {/* Bayangan lipatan halus di sisi punggung buku (gutter crease) */}
      <div
        className="absolute inset-y-0 pointer-events-none"
        style={{
          width: '28px',
          right: side === 'left' ? 0 : 'auto',
          left: side === 'right' ? 0 : 'auto',
          background:
            side === 'left'
              ? 'linear-gradient(90deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0.09) 75%, rgba(45,36,30,0.16) 100%)'
              : 'linear-gradient(270deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0.08) 75%, rgba(45,36,30,0.14) 100%)',
        }}
      />
    </div>
  );
}
