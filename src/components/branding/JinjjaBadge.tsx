interface JinjjaBadgeProps {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<JinjjaBadgeProps['size']>, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-0.5',
  lg: 'text-lg sm:text-xl px-3 py-1',
};

export function JinjjaBadge({ size = 'sm' }: JinjjaBadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-black italic tracking-tight text-[#C83E2B] select-none ${SIZE_CLASSES[size]}`}
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      Jinjja!
    </span>
  );
}
