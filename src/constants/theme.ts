export const THEME = {
  studioBg: '#F2ECE1',
  paper: '#FAF5EB',
  paperAlt: '#F4EDE0',
  birch: '#E8DEC8',
  birchDeep: '#D8C9AE',
  olive: '#6B7D3C',
  oliveDark: '#55652E',
  oliveSoft: '#ECF1DF',
  terracotta: '#C83E2B',
  terracottaSoft: '#FBEAE7',
  brass: '#C9A754',
  ink: '#2D241E',
  muted: '#72665C',
  sky: '#9BC0D6',
} as const;

/** Rasio aspek A3 Landscape utuh (420mm x 297mm = 1.41414...) */
export const A3_ASPECT = 420 / 297;

/** Durasi animasi membalik halaman 3D (ms) */
export const FLIP_DURATION_MS = 740;

/** Batas zoom flipbook */
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 2.2;
export const ZOOM_STEP = 0.2;

export const DEFAULT_PDF_NAME = 'NARE RACK - MANUAL BOOK.pdf';

export interface PdfCandidate {
  url: string;
  name: string;
}

/**
 * Daftar lokasi kandidat PDF utama yang disajikan dari folder `public/`.
 * Menggunakan `import.meta.env.BASE_URL` agar tetap berjalan baik di root maupun subpath.
 */
export function getDefaultPdfCandidates(): PdfCandidate[] {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return [
    {
      url: `${normalizedBase}NARE%20RACK%20-%20MANUAL%20BOOK.pdf`,
      name: DEFAULT_PDF_NAME,
    },
    {
      url: `${normalizedBase}manual.pdf`,
      name: DEFAULT_PDF_NAME,
    },
  ];
}
