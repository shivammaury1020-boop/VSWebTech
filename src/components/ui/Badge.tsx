import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'forest' | 'lime' | 'neutral' | 'dark';
  className?: string;
}

const BADGE_CLASSES = {
  forest: 'border-[#153D30]/15 bg-[#153D30]/8 text-[#153D30]',
  lime: 'border-[#B8F36A] bg-[#B8F36A]/25 text-[#102D24]',
  neutral: 'border-[#E5E9E3] bg-[#F5F6F2] text-[#4B5563]',
  dark: 'border-[#171C1B] bg-[#171C1B] text-[#FFFFFF]',
};

export function Badge({ children, variant = 'forest', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        BADGE_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
