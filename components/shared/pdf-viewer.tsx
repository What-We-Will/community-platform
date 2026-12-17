"use client";

import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

type PdfViewerProps = {
  href: string;
  title: string;
  className: string;
};

function pdfSrc(href: string, fitWidth: boolean) {
  const view = fitWidth ? "view=FitH&zoom=page-width" : "view=Fit";
  return `${href}#${view}`;
}

export function PdfViewer({ href, title, className }: PdfViewerProps) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const apply = () => setSrc(pdfSrc(href, media.matches));
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [href]);

  if (!src) {
    return <div className={className} />;
  }

  return <iframe src={src} title={title} className={className} />;
}
