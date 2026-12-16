import { useState, useRef, useCallback } from 'react';
import { THEME } from './constants/theme';
import type { ViewMode } from './types/manual';
import { useManualDocument } from './hooks/useManualDocument';
import { useFlipbookNavigation } from './hooks/useFlipbookNavigation';
import { useStageDimensions } from './hooks/useStageDimensions';
import { TopNavbar } from './components/layout/TopNavbar';
import { BottomDock } from './components/layout/BottomDock';
import { ThumbnailFilmstrip } from './components/layout/ThumbnailFilmstrip';
import {
  DragDropOverlay,
  ErrorBanner,
  LoadingOverlay,
  StatusPill,
} from './components/layout/StatusBanners';
import { FlipbookStage } from './components/viewer/FlipbookStage';
import { SmoothScrollGallery } from './components/viewer/SmoothScrollGallery';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('flipbook');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [showStatusPill, setShowStatusPill] = useState<boolean>(true);

  const appRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const resetNavRef = useRef<() => void>(() => {});

  const handleDocumentReset = useCallback(() => {
    resetNavRef.current();
  }, []);

  const doc = useManualDocument({ onDocumentReset: handleDocumentReset });

  const handleEscape = useCallback(() => {
    setShowSettings(false);
    setShowThumbnails(false);
  }, []);

  const nav = useFlipbookNavigation({
    totalPages: doc.pages.length,
    viewMode,
    soundEnabled,
    appRef,
    onEscape: handleEscape,
  });
  resetNavRef.current = nav.resetNavigation;

  const sheetDimensions = useStageDimensions({
    stageRef,
    pages: doc.pages,
    currentPage: nav.currentPage,
    layoutDependencies: [viewMode, showThumbnails, showStatusPill],
  });

  const handleSelectFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      setShowStatusPill(true);
      void doc.handlePdfUpload(file);
    },
    [doc]
  );

  const handleJumpToPage = useCallback(
    (idx: number) => {
      setShowThumbnails(false);
      nav.jumpToPage(idx);
    },
    [nav]
  );

  const activePageObj = doc.pages[nav.currentPage];
  const isBusyLoading = doc.isLoadingInitial || doc.isRendering;

  return (
    <div
      ref={appRef}
      className="min-h-screen h-screen w-full flex flex-col overflow-hidden select-none"
      style={{
        backgroundColor: THEME.studioBg,
        backgroundImage:
          'radial-gradient(circle at 50% 38%, rgba(255,255,255,0.72) 0%, rgba(242,236,225,0.85) 100%)',
        color: THEME.ink,
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingFile(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDraggingFile(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingFile(false);
        handleSelectFile(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          handleSelectFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      <TopNavbar
        viewMode={viewMode}
        splitA3ToA4={doc.splitA3ToA4}
        soundEnabled={soundEnabled}
        isFullscreen={nav.isFullscreen}
        isRendering={isBusyLoading}
        showSettings={showSettings}
        sourceMode={doc.sourceMode}
        pdfUrl={doc.pdfUrl}
        fileName={doc.fileName}
        onViewModeChange={setViewMode}
        onUploadClick={() => fileInputRef.current?.click()}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onToggleSettings={() => setShowSettings((v) => !v)}
        onCloseSettings={() => setShowSettings(false)}
        onToggleFullscreen={nav.toggleFullscreen}
        onToggleSplit={() => void doc.handleToggleSplit()}
        onResetToMainPdf={() => void doc.loadMainPdfFromPublic()}
      />

      <StatusPill
        visible={showStatusPill && !isBusyLoading && doc.pages.length > 0}
        sourceMode={doc.sourceMode}
        fileName={doc.fileName}
        splitA3ToA4={doc.splitA3ToA4}
        isBackgroundRendering={doc.isBackgroundRendering}
        renderProgress={doc.renderProgress}
        onUploadClick={() => fileInputRef.current?.click()}
        onDismiss={() => setShowStatusPill(false)}
      />

      <ErrorBanner message={doc.errorMessage} onDismiss={doc.clearError} />

      <main
        ref={stageRef}
        className="flex-1 relative w-full min-h-0 overflow-hidden flex items-center justify-center"
      >
        <DragDropOverlay visible={isDraggingFile} />

        <LoadingOverlay
          visible={isBusyLoading}
          status={doc.renderStatus}
          progress={doc.renderProgress}
        />

        {viewMode === 'flipbook' && (
          <FlipbookStage
            pages={doc.pages}
            currentPage={nav.currentPage}
            flipState={nav.flipState}
            hoverCorner={nav.hoverCorner}
            zoom={nav.zoom}
            sheetDimensions={sheetDimensions}
            stageRef={stageRef}
            onHoverCornerChange={nav.setHoverCorner}
            onPrev={nav.goPrev}
            onNext={nav.goNext}
            onWheelZoom={nav.adjustZoomByWheel}
          />
        )}

        {viewMode === 'scroll' && <SmoothScrollGallery pages={doc.pages} />}
      </main>

      <ThumbnailFilmstrip
        isOpen={showThumbnails}
        pages={doc.pages}
        currentPage={nav.currentPage}
        onSelectPage={handleJumpToPage}
        onClose={() => setShowThumbnails(false)}
      />

      <BottomDock
        viewMode={viewMode}
        currentPage={nav.currentPage}
        totalPages={doc.pages.length}
        activePageTitle={activePageObj?.title}
        zoom={nav.zoom}
        showThumbnails={showThumbnails}
        onPrev={nav.goPrev}
        onNext={nav.goNext}
        onZoomIn={nav.zoomIn}
        onZoomOut={nav.zoomOut}
        onResetZoom={nav.resetZoom}
        onToggleThumbnails={() => setShowThumbnails((v) => !v)}
      />
    </div>
  );
}
