import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5825da]/30 disabled:pointer-events-none disabled:opacity-50 cursor-pointer shadow-xs active:scale-[0.98]';
    
    const variants = {
      default: 'bg-[#5825da] text-white hover:bg-[#4319b8] shadow-md hover:shadow-lg',
      destructive: 'bg-red-500 text-white hover:bg-red-600 shadow-xs',
      outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 hover:border-slate-300',
      secondary: 'bg-purple-50 text-[#5825da] hover:bg-purple-100 font-bold',
      ghost: 'hover:bg-slate-100 hover:text-slate-900 shadow-none',
      link: 'text-[#5825da] underline-offset-4 hover:underline shadow-none p-0',
    };

    const sizes = {
      default: 'h-11 px-5 py-2.5',
      sm: 'h-9 rounded-xl px-3.5 text-xs',
      lg: 'h-13 rounded-2xl px-8 text-base font-bold',
      icon: 'h-10 w-10 p-0 rounded-xl',
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
