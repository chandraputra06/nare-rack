import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { ManualPage } from '../types/manual';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Validasi magic bytes "%PDF" agar tidak mem-parse fallback HTML 200 OK.
 */
export function isValidPdfBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 4) return false;
  const header = new Uint8Array(buffer.slice(0, 4));
  return (
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46
  );
}

export interface RenderPdfOptions {
  shouldSplit: boolean;
  onProgress?: (percent: number, status: string) => void;
  /**
   * Dipanggil setelah halaman pertama (dan setiap halaman berikutnya) selesai dirender
   * agar pembaca dapat langsung melihat halaman pertama tanpa menunggu seluruh dokumen selesai.
   */
  onPagesUpdate?: (pages: ManualPage[], isFirstReady: boolean) => void;
  signal?: AbortSignal;
}

const TARGET_MAX_DIMENSION = 1800;

/**
 * Merender ArrayBuffer PDF menjadi daftar gambar halaman beresolusi tinggi.
 * Mendukung format A3 Landscape utuh maupun opsional belah A3 -> A4.
 */
export async function renderPdfBufferToPages(
  arrayBuffer: ArrayBuffer,
  options: RenderPdfOptions
): Promise<ManualPage[]> {
  const { shouldSplit, onProgress, onPagesUpdate, signal } = options;

  onProgress?.(5, 'Menyiapkan dokumen PDF...');

  const dataCopy = new Uint8Array(arrayBuffer.slice(0));
  const loadingTask = pdfjsLib.getDocument({ data: dataCopy });

  const abortHandler = () => {
    void loadingTask.destroy();
  };
  signal?.addEventListener('abort', abortHandler, { once: true });

  const pdf = await loadingTask.promise;

  try {
    const total = pdf.numPages;
    if (total === 0) {
      throw new Error('Dokumen PDF tidak memiliki halaman yang dapat ditampilkan.');
    }

    const pages: ManualPage[] = [];

    for (let pageNum = 1; pageNum <= total; pageNum++) {
      if (signal?.aborted) {
        throw new DOMException('Render dibatalkan', 'AbortError');
      }

      onProgress?.(
        Math.max(8, Math.round(((pageNum - 1) / total) * 100)),
        `Merender halaman ${pageNum} dari ${total}...`
      );

      const page = await pdf.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.min(
        2.2,
        Math.max(1.2, TARGET_MAX_DIMENSION / Math.max(baseViewport.width, baseViewport.height))
      );
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) {
        throw new Error('Browser tidak mendukung Canvas 2D untuk merender PDF.');
      }

      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport }).promise;

      if (signal?.aborted) {
        throw new DOMException('Render dibatalkan', 'AbortError');
      }

      const isWideLandscape = viewport.width > viewport.height * 1.15;

      if (shouldSplit && isWideLandscape) {
        const halfW = Math.floor(canvas.width / 2);
        const sides: Array<'left' | 'right'> = ['left', 'right'];

        sides.forEach((side, idx) => {
          const halfCanvas = document.createElement('canvas');
          halfCanvas.width = halfW;
          halfCanvas.height = canvas.height;
          const hCtx = halfCanvas.getContext('2d', { alpha: false });
          if (!hCtx) return;

          hCtx.fillStyle = '#FFFFFF';
          hCtx.fillRect(0, 0, halfW, canvas.height);
          hCtx.drawImage(
            canvas,
            idx === 0 ? 0 : halfW,
            0,
            halfW,
            canvas.height,
            0,
            0,
            halfW,
            canvas.height
          );

          pages.push({
            id: `pdf-${pageNum}-${side}`,
            title: `Halaman ${pages.length + 1}`,
            width: halfW,
            height: canvas.height,
            src: halfCanvas.toDataURL('image/jpeg', 0.92),
          });
        });

        onPagesUpdate?.([...pages], pageNum === 1);
      } else {
        const renderedPage: ManualPage = {
          id: `pdf-${pageNum}`,
          title: `Halaman ${pageNum}`,
          width: canvas.width,
          height: canvas.height,
          src: canvas.toDataURL('image/jpeg', 0.92),
        };

        if (pageNum === 1 && !shouldSplit) {
          // Siapkan placeholder halaman 2..N agar jumlah total halaman langsung akurat
          pages.push(renderedPage);
          for (let future = 2; future <= total; future++) {
            pages.push({
              id: `pdf-${future}`,
              title: `Halaman ${future}`,
              width: canvas.width,
              height: canvas.height,
              isLoading: true,
            });
          }
          onPagesUpdate?.([...pages], true);
        } else if (!shouldSplit) {
          pages[pageNum - 1] = renderedPage;
          onPagesUpdate?.([...pages], false);
        } else {
          pages.push(renderedPage);
          onPagesUpdate?.([...pages], pageNum === 1);
        }
      }

      onProgress?.(Math.round((pageNum / total) * 100), `Merender halaman ${pageNum} dari ${total}...`);
    }

    return pages;
  } finally {
    signal?.removeEventListener('abort', abortHandler);
    await pdf.destroy();
  }
}
