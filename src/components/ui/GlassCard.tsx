import type {HTMLAttributes, ReactNode} from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  subtle?: boolean;
  standoffs?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  interactive = false,
  subtle = false,
  standoffs = true,
  className = '',
  ...props
}: GlassCardProps) {
  const variantClass = interactive
    ? 'glass-card-interactive'
    : subtle
      ? 'glass-surface'
      : 'glass-card';

  return (
    <div className={`${variantClass} glass-glint rounded-2xl ${className}`} {...props}>
      {standoffs && (
        <>
          <span aria-hidden="true" className="glass-standoff top-2.5 left-2.5" />
          <span aria-hidden="true" className="glass-standoff top-2.5 right-2.5" />
          <span aria-hidden="true" className="glass-standoff bottom-2.5 left-2.5" />
          <span aria-hidden="true" className="glass-standoff bottom-2.5 right-2.5" />
        </>
      )}
      <span aria-hidden="true" className="glass-bottom-spark" />
      <div className="relative z-10 h-full w-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
