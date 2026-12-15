"use client";

import { useState } from "react";

/**
 * Seamless-loop track. The server renders the items once; after hydration an aria-hidden copy of the
 * markup is appended and only then does the scroll animation start (it translates by -50%, so it needs
 * the copy). This keeps the duplicate out of the HTML and the RSC payload.
 */
export function MarqueeTrack({
  children,
  className,
  animation,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  /** Animation utility classes, applied once the copy exists. */
  animation: string;
  style?: React.CSSProperties;
}) {
  const [copy, setCopy] = useState<string | null>(null);

  return (
    <div className={`${className ?? ""} ${copy ? animation : ""}`} style={style}>
      <div
        // Runs on mount only (never during SSR): snapshot the rendered items once.
        ref={(el) => {
          if (el) setCopy((prev) => prev ?? el.innerHTML);
        }}
        className="contents"
      >
        {children}
      </div>
      {copy && <div aria-hidden className="contents motion-reduce:hidden" dangerouslySetInnerHTML={{ __html: copy }} />}
    </div>
  );
}
