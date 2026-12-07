import type { CSSProperties, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Locomotive Scroll speed. Small values (0.05 to 0.15) read best. */
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * A masked frame whose content drifts as the page scrolls.
 * Movement comes from Locomotive Scroll's `data-scroll-speed`.
 */
export function Parallax({ children, speed = 0.08, className = '', style }: Props) {
  return (
    <div className={`par ${className}`.trim()} style={style}>
      <div className="par__inner" data-scroll data-scroll-speed={speed}>
        {children}
      </div>
    </div>
  );
}
