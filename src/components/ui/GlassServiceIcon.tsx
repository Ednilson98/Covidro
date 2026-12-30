interface GlassServiceIconProps {
  kind: 'facade' | 'stairs' | 'mirror';
  className?: string;
}

/** Crisp white architectural line illustrations matching Mockup 1's glass service tiles */
export function GlassServiceIcon({kind, className = 'h-12 w-14'}: GlassServiceIconProps) {
  if (kind === 'facade') {
    return (
      <svg
        viewBox="0 0 64 56"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 16L32 8L52 16V44L32 50L12 44V16Z"
          fill="rgba(255,255,255,0.22)"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M32 8V50" stroke="rgba(255,255,255,0.95)" strokeWidth="1.4" />
        <path d="M12 25L32 19L52 25" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
        <path d="M12 34L32 30L52 34" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
        <path d="M22 12V47" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
        <path d="M42 12V47" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
        <path d="M15 20L29 14.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'stairs') {
    return (
      <svg
        viewBox="0 0 64 56"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M14 26L46 10V26L14 42V26Z"
          fill="rgba(255,255,255,0.24)"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M14 26L46 10" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
        <path
          d="M12 45H21V40H29V35H37V30H45V25H52"
          stroke="rgba(255,255,255,0.94)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="36" r="1.4" fill="#ffffff" />
        <circle cx="31" cy="30" r="1.4" fill="#ffffff" />
        <circle cx="42" cy="24.5" r="1.4" fill="#ffffff" />
        <path d="M22 25L36 18" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="10"
        y="12"
        width="20"
        height="32"
        rx="2"
        fill="rgba(255,255,255,0.24)"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth="1.6"
      />
      <rect
        x="13.5"
        y="15.5"
        width="13"
        height="25"
        rx="1"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="1"
      />
      <path d="M15 22L23 17" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M36 13L46 10V44L36 41V13Z"
        fill="rgba(255,255,255,0.20)"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M54 13L46 10V44L54 41V13Z"
        fill="rgba(255,255,255,0.14)"
        stroke="rgba(255,255,255,0.88)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M39 20L44 18" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
