import type { CSSProperties, ReactNode } from 'react';
import { THEME } from '../../constants/theme';
import { JinjjaBadge } from '../branding/JinjjaBadge';

const A3_PATTERN_STYLE: CSSProperties = {
  backgroundColor: THEME.paper,
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='96' height='96' viewBox='0 0 96 96' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='18' cy='22' r='2' fill='%23D8C9AE' fill-opacity='0.55'/%3E%3Ccircle cx='72' cy='68' r='2' fill='%23D8C9AE' fill-opacity='0.55'/%3E%3Cpath d='M52 24q4-4 8 0t8 0' stroke='%23D8C9AE' stroke-width='1.8' fill='none' stroke-linecap='round' stroke-opacity='0.65'/%3E%3Cpath d='M12 72q4-4 8 0t8 0' stroke='%23D8C9AE' stroke-width='1.8' fill='none' stroke-linecap='round' stroke-opacity='0.65'/%3E%3C/svg%3E")`,
};

interface A3PageShellProps {
  pageNum: number;
  children: ReactNode;
  hideFooter?: boolean;
}

export function A3PageShell({ pageNum, children, hideFooter = false }: A3PageShellProps) {
  return (
    <div
      className="w-full h-full flex flex-col justify-between p-[4.5%] relative overflow-hidden text-[#2D241E]"
      style={A3_PATTERN_STYLE}
    >
      <div className="flex-1 flex flex-col min-h-0">{children}</div>
      {!hideFooter && (
        <div className="pt-2 mt-2 border-t border-[#E5D9C3]/80 flex items-center justify-between shrink-0">
          <JinjjaBadge size="sm" />
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-[0.14em] text-[#72665C]">
            <span>NARE RACK</span>
            <span className="text-[#2D241E] font-black text-xs sm:text-sm">{pageNum}</span>
          </div>
        </div>
      )}
    </div>
  );
}

interface StepBadgeProps {
  num: number;
}

export function StepBadge({ num }: StepBadgeProps) {
  return (
    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#C83E2B] text-white font-black text-sm sm:text-base flex items-center justify-center border-2 border-[#2D241E] shadow-sm shrink-0">
      {num}
    </span>
  );
}
