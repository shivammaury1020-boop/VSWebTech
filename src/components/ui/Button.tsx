import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'outline-light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type RouterLinkProps = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
};

type AnchorProps = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#B7FF45] text-[#080D0B] hover:bg-[#c6ff6a] border border-[#B7FF45] font-semibold shadow-[0_0_24px_-6px_rgba(183,255,69,0.55)] hover:shadow-[0_0_32px_-4px_rgba(183,255,69,0.75)]',
  dark:
    'bg-[#10251D] text-[#F5F7F5] hover:bg-[#17362A] border border-[#20C997]/35 hover:border-[#B7FF45]/55 font-semibold shadow-sm',
  secondary:
    'bg-[#0D1713]/85 text-[#F5F7F5] hover:bg-[#10251D] border border-white/15 hover:border-[#20C997]/50 font-medium backdrop-blur-md',
  'outline-light':
    'bg-white/[0.04] text-[#F5F7F5] hover:bg-[#10251D]/80 border border-white/20 hover:border-[#B7FF45]/50 font-medium backdrop-blur-md',
  ghost:
    'bg-transparent text-[#9CA3AF] hover:text-[#F5F7F5] hover:bg-white/[0.06] border border-transparent font-medium',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base rounded-xl gap-2',
};

export function Button(props: ButtonProps | RouterLinkProps | AnchorProps) {
  const { variant = 'primary', size = 'md', className, children } = props;

  const classes = cn(
    'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7FF45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D0B] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer select-none active:scale-[0.98]',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
        onClick={props.onClick}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
