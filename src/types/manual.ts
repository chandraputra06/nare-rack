import type { ReactNode } from 'react';

export type ViewMode = 'flipbook' | 'scroll';

export type SourceMode = 'builtin' | 'main-pdf' | 'uploaded';

export type FlipDirection = 'next' | 'prev';

export type FlipPhase = 'start' | 'turning';

export interface FlipState {
  dir: FlipDirection;
  from: number;
  to: number;
  phase: FlipPhase;
}

export type HoverCorner = 'left' | 'right' | null;

export interface StageSize {
  width: number;
  height: number;
}

export interface ManualPage {
  id: string;
  title: string;
  width: number;
  height: number;
  src?: string;
  render?: () => ReactNode;
  isLoading?: boolean;
}
