"use client";

import { useEffect, useRef, useState } from "react";

const INSTAGRAM_EMBED_SRC = "https://www.instagram.com/www_rise/embed/";
const NARROW_WIDTH = 640;

function embedHeight(width: number) {
  return Math.round(width * (2 / 3) + 240);
}

export function InstagramEmbed() {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(NARROW_WIDTH);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    const update = () => setWidth(element.clientWidth || NARROW_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const scale = width > 0 && width < NARROW_WIDTH ? width / NARROW_WIDTH : 1;
  const narrow = scale < 1;
  const height = embedHeight(narrow ? NARROW_WIDTH : width);

  return (
    <section aria-label="What We Will on Instagram">
      <div ref={frame} className="w-full">
        <div
          className="relative w-full overflow-hidden rounded-lg border border-border bg-white"
          style={{ height: narrow ? height * scale : height }}
        >
          <iframe
            src={INSTAGRAM_EMBED_SRC}
            title="What We Will on Instagram (@www_rise)"
            className="absolute top-0 left-0 origin-top-left border-0"
            style={
              narrow
                ? { width: NARROW_WIDTH, height, transform: `scale(${scale})` }
                : { width: "100%", height }
            }
          />
        </div>
      </div>
    </section>
  );
}
