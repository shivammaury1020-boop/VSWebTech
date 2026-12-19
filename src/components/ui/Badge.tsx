import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'forest' | 'lime' | 'neutral' | 'dark';
  className?: string;
}

const BADGE_CLASSES = {
  forest: 'border-[#20C997]/30 bg-[#10251D]/80 text-[#20C997]',
  lime: 'border-[#B7FF45]/45 bg-[#B7FF45]/15 text-[#B7FF45]',
  neutral: 'border-white/15 bg-white/[0.05] text-[#9CA3AF]',
  dark: 'border-white/15 bg-[#080D0B]/90 text-[#F5F7F5]',
};

export function Badge({ children, variant = 'forest', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide backdrop-blur-md',
        BADGE_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
