import {ASSETS, COMPANY} from '../../data/covidro';

interface BrandMarkProps {
  size?: 'sm' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  size = 'sm',
  showTagline = false,
  className = '',
}: BrandMarkProps) {
  const isLarge = size === 'lg';

  return (
    <span className={`inline-flex items-center ${isLarge ? 'gap-3' : 'gap-2.5'} ${className}`}>
      <span
        className={`glass-brand-badge inline-flex items-center justify-center shrink-0 ${
          isLarge ? 'h-11 w-12 rounded-xl p-1.5' : 'h-8.5 w-9.5 rounded-[10px] p-1'
        }`}
      >
        <img
          src={ASSETS.logo}
          alt=""
          aria-hidden="true"
          width={40}
          height={36}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-contain select-none"
          draggable={false}
        />
      </span>
      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-brand font-extrabold uppercase text-white tracking-[0.07em] drop-shadow-[0_1px_8px_rgba(6,16,32,0.34)] ${
            isLarge ? 'text-xl sm:text-2xl' : 'text-[1.08rem] sm:text-[1.2rem]'
          }`}
        >
          {COMPANY.brand}
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.08em] text-white/74 uppercase">
            Soluções em Vidro
          </span>
        )}
      </span>
    </span>
  );
}
