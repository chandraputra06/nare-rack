import { useState, useEffect, useRef, useCallback } from 'react';
import { DEFAULT_PDF_NAME, getDefaultPdfCandidates } from '../constants/theme';
import type { ManualPage, SourceMode } from '../types/manual';
import { isValidPdfBuffer, renderPdfBufferToPages } from '../utils/pdfRenderer';
import { buildBuiltinManualPages } from '../components/fallback/buildBuiltinPages';

interface UseManualDocumentOptions {
  onDocumentReset?: () => void;
}

export function useManualDocument({ onDocumentReset }: UseManualDocumentOptions = {}) {
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>(DEFAULT_PDF_NAME);
  const [sourceMode, setSourceMode] = useState<SourceMode>('main-pdf');
  const [pages, setPages] = useState<ManualPage[]>([]);

  const [isLoadingInitial, setIsLoadingInitial] = useState<boolean>(true);
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [isBackgroundRendering, setIsBackgroundRendering] = useState<boolean>(false);
  const [renderProgress, setRenderProgress] = useState<number>(0);
  const [renderStatus, setRenderStatus] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [splitA3ToA4, setSplitA3ToA4] = useState<boolean>(false);

  const blobUrlRef = useRef<string | null>(null);
  const activeTaskControllerRef = useRef<AbortController | null>(null);
  const onDocumentResetRef = useRef(onDocumentReset);
  onDocumentResetRef.current = onDocumentReset;

  const beginExclusiveTask = useCallback((): AbortController => {
    activeTaskControllerRef.current?.abort();
    const controller = new AbortController();
    activeTaskControllerRef.current = controller;
    return controller;
  }, []);

  const renderBufferWithController = useCallback(
    async (
      controller: AbortController,
      arrayBuffer: ArrayBuffer,
      shouldSplit: boolean,
      nextFileName: string,
      nextSourceMode: SourceMode,
      nextUrl: string | null
    ) => {
      setIsRendering(true);
      setIsBackgroundRendering(false);
      setErrorMessage('');
      setRenderProgress(5);
      setRenderStatus('Menyiapkan dokumen PDF...');

      try {
        const finalPages = await renderPdfBufferToPages(arrayBuffer, {
          shouldSplit,
          signal: controller.signal,
          onProgress: (percent, status) => {
            if (controller.signal.aborted) return;
            setRenderProgress(percent);
            setRenderStatus(status);
          },
          onPagesUpdate: (updatedPages, isFirstReady) => {
            if (controller.signal.aborted) return;
            setPages(updatedPages);
            if (isFirstReady) {
              setFileName(nextFileName);
              setSourceMode(nextSourceMode);
              setPdfUrl(nextUrl);
              onDocumentResetRef.current?.();
              // Langsung tampilkan halaman pertama segera setelah siap
              setIsLoadingInitial(false);
              setIsRendering(false);
              setIsBackgroundRendering(updatedPages.length > 1);
            }
          },
        });

        if (!controller.signal.aborted) {
          setPages(finalPages);
          setFileName(nextFileName);
          setSourceMode(nextSourceMode);
          setPdfUrl(nextUrl);
        }
      } catch (err) {
        if (controller.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Gagal merender file PDF. Pastikan file valid dan tidak terenkripsi.';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsRendering(false);
          setIsBackgroundRendering(false);
          setRenderStatus('');
        }
      }
    },
    []
  );

  /**
   * Memuat otomatis NARE RACK - MANUAL BOOK.pdf dari folder /public.
   * Jika file tidak ditemukan, jatuh kembali ke edisi bawaan A3.
   */
  const loadMainPdfFromPublic = useCallback(
    async (splitOverride?: boolean) => {
      const controller = beginExclusiveTask();
      const activeSplit = typeof splitOverride === 'boolean' ? splitOverride : splitA3ToA4;

      setIsLoadingInitial(true);
      setErrorMessage('');
      setRenderProgress(10);
      setRenderStatus(`Memuat ${DEFAULT_PDF_NAME}...`);

      const candidates = getDefaultPdfCandidates();

      try {
        for (const candidate of candidates) {
          if (controller.signal.aborted) return;

          try {
            const res = await fetch(candidate.url, { signal: controller.signal });
            if (!res.ok) continue;

            const buf = await res.arrayBuffer();
            if (controller.signal.aborted) return;
            if (!isValidPdfBuffer(buf)) continue;

            setPdfBuffer(buf);
            await renderBufferWithController(
              controller,
              buf,
              activeSplit,
              candidate.name,
              'main-pdf',
              candidate.url
            );
            return;
          } catch (err) {
            if (controller.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
              return;
            }
            // Lanjut ke kandidat berikutnya
          }
        }

        if (controller.signal.aborted) return;

        // Fallback ke edisi bawaan jika PDF tidak tersedia di /public
        setPdfBuffer(null);
        setPdfUrl(null);
        setFileName(DEFAULT_PDF_NAME);
        setSourceMode('builtin');
        setPages(buildBuiltinManualPages());
        onDocumentResetRef.current?.();
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingInitial(false);
        }
      }
    },
    [beginExclusiveTask, splitA3ToA4, renderBufferWithController]
  );

  // Auto-load PDF utama saat web pertama kali dibuka
  useEffect(() => {
    void loadMainPdfFromPublic(false);

    return () => {
      activeTaskControllerRef.current?.abort();
      activeTaskControllerRef.current = null;
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePdfUpload = useCallback(
    async (file: File) => {
      const isPdfFile =
        file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      if (!isPdfFile) {
        setErrorMessage('Mohon unggah file dengan format PDF (.pdf).');
        return;
      }

      const controller = beginExclusiveTask();

      try {
        const buf = await file.arrayBuffer();
        if (controller.signal.aborted) return;

        if (!isValidPdfBuffer(buf)) {
          setErrorMessage('File yang dipilih bukan dokumen PDF yang valid.');
          return;
        }

        if (blobUrlRef.current) {
          URL.revokeObjectURL(blobUrlRef.current);
        }
        const nextBlobUrl = URL.createObjectURL(file);
        blobUrlRef.current = nextBlobUrl;

        setPdfBuffer(buf);
        await renderBufferWithController(
          controller,
          buf,
          splitA3ToA4,
          file.name,
          'uploaded',
          nextBlobUrl
        );
      } catch {
        if (!controller.signal.aborted) {
          setErrorMessage('Gagal membaca file PDF yang diunggah.');
        }
      }
    },
    [beginExclusiveTask, splitA3ToA4, renderBufferWithController]
  );

  const handleToggleSplit = useCallback(async () => {
    const nextSplit = !splitA3ToA4;
    setSplitA3ToA4(nextSplit);
    if (pdfBuffer) {
      const controller = beginExclusiveTask();
      await renderBufferWithController(
        controller,
        pdfBuffer,
        nextSplit,
        fileName,
        sourceMode,
        pdfUrl
      );
    }
  }, [beginExclusiveTask, splitA3ToA4, pdfBuffer, fileName, sourceMode, pdfUrl, renderBufferWithController]);

  return {
    pages,
    fileName,
    pdfUrl,
    sourceMode,
    splitA3ToA4,
    isLoadingInitial,
    isRendering,
    isBackgroundRendering,
    renderProgress,
    renderStatus,
    errorMessage,
    clearError: () => setErrorMessage(''),
    loadMainPdfFromPublic,
    handlePdfUpload,
    handleToggleSplit,
  };
}
