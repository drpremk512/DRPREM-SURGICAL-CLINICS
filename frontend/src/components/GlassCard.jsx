import React from 'react';
import { cn } from '@/lib/utils';

const GlassCard = ({ children, className, hover = true, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white/70 backdrop-blur-xl border border-white/40',
        'shadow-[0_8px_30px_rgb(0,0,0,0.04)]',
        hover && 'hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1',
        'transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;