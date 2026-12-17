"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// public/pdf.worker.min.mjs must be the worker from the installed pdfjs-dist version.
const WORKER_SRC = "/pdf.worker.min.mjs";

type PdfViewerProps = {
  href: string;
  title: string;
  className: string;
};

export function fitWidthScale(pageWidth: number, containerWidth: number) {
  if (pageWidth <= 0 || containerWidth <= 0) return 1;
  return containerWidth / pageWidth;
}

export function PdfViewer({ href, title, className }: PdfViewerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    const frame = frameRef.current;
    const pages = pagesRef.current;
    if (!frame || !pages) return;

    let cancelled = false;
    let generation = 0;
    let renderedWidth = 0;
    const tasks: { cancel: () => void }[] = [];

    const paint = async (pdf: {
      numPages: number;
      getPage: (pageNumber: number) => Promise<{
        getViewport: (params: { scale: number }) => { width: number; height: number };
        render: (params: {
          canvas: HTMLCanvasElement;
          viewport: { width: number; height: number };
          transform?: number[];
        }) => { promise: Promise<void>; cancel: () => void };
      }>;
    }, width: number) => {
      const current = ++generation;
      renderedWidth = width;
      for (const task of tasks) task.cancel();
      tasks.length = 0;
      pages.replaceChildren();

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        if (cancelled || current !== generation) return;
        const page = await pdf.getPage(pageNumber);
        if (cancelled || current !== generation) return;
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: fitWidthScale(base.width, width) });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width * ratio);
        canvas.height = Math.floor(viewport.height * ratio);
        canvas.style.display = "block";
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.maxWidth = "100%";
        canvas.style.height = "auto";
        pages.appendChild(canvas);
        const task = page.render({
          canvas,
          viewport,
          transform: ratio === 1 ? undefined : [ratio, 0, 0, ratio, 0, 0],
        });
        tasks.push(task);
        try {
          await task.promise;
        } catch {
          if (cancelled || current !== generation) return;
          throw new Error("Could not draw the PDF page");
        }
        if (!cancelled && current === generation) setStatus("ready");
      }
      renderedWidth = width;
    };

    let pdfDocument: { destroy: () => Promise<void> } | null = null;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    const start = async () => {
      const pdfjs = await import("pdfjs-dist");
      if (cancelled) return;
      pdfjs.GlobalWorkerOptions.workerSrc = WORKER_SRC;
      const task = pdfjs.getDocument(href);
      loadingTask = task;
      const pdf = await task.promise;
      if (cancelled) {
        await pdf.destroy();
        return;
      }
      pdfDocument = pdf;

      const renderWidth = () => {
        const width = Math.floor(frame.clientWidth);
        if (width < 1 || width === renderedWidth) return;
        void paint(pdf, width).catch(() => {
          if (!cancelled) setStatus("fallback");
        });
      };

      renderWidth();
      const observer = new ResizeObserver(renderWidth);
      observer.observe(frame);
      return observer;
    };

    let observer: ResizeObserver | undefined;
    start()
      .then((next) => {
        if (cancelled) {
          next?.disconnect();
          return;
        }
        observer = next;
      })
      .catch(() => {
        if (!cancelled) setStatus("fallback");
      });

    return () => {
      cancelled = true;
      generation += 1;
      observer?.disconnect();
      for (const task of tasks) task.cancel();
      if (pdfDocument) void pdfDocument.destroy();
      else void loadingTask?.destroy();
    };
  }, [href]);

  if (status === "fallback") {
    return <iframe src={`${href}#zoom=page-width`} title={title} className={className} />;
  }

  return (
    <div
      ref={frameRef}
      role="region"
      aria-label={title}
      tabIndex={0}
      className={cn(
        "min-w-0 overflow-x-hidden overflow-y-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange",
        className,
      )}
    >
      {status === "loading" && (
        <p className="px-4 py-6 text-sm text-muted-foreground">Loading document…</p>
      )}
      <div ref={pagesRef} className="w-full min-w-0" />
    </div>
  );
}
