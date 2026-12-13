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
    'bg-[#B8F36A] text-[#151B18] hover:bg-[#a9e858] border border-[#B8F36A] font-semibold shadow-sm',
  dark: 'bg-[#171C1B] text-[#FFFFFF] hover:bg-[#153D30] border border-[#171C1B] hover:border-[#153D30] font-semibold',
  secondary:
    'bg-[#FFFFFF] text-[#151B18] hover:bg-[#F5F6F2] border border-[#E5E9E3] hover:border-[#153D30]/35 font-medium',
  'outline-light':
    'bg-[#102D24]/70 text-[#FFFFFF] hover:bg-[#153D30] border border-white/25 font-medium backdrop-blur-sm',
  ghost:
    'bg-transparent text-[#4B5563] hover:text-[#151B18] hover:bg-[#F5F6F2] border border-transparent font-medium',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base rounded-lg gap-2',
};

export function Button(props: ButtonProps | RouterLinkProps | AnchorProps) {
  const { variant = 'primary', size = 'md', className, children } = props;

  const classes = cn(
    'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#153D30] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer select-none active:scale-[0.98]',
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
