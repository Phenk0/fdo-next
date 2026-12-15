"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type Props = {
  url: string;
};
const options = {
  cMapUrl: "/cmaps/",
  standardFontDataUrl: "/standard_fonts/",
  wasmUrl: "/wasm/",
};

export function PdfViewerClient({ url }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full min-w-0">
      <Document
        file={url}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        options={options}
        loading={
          <p className="text-sm text-muted-foreground">Завантаження PDF...</p>
        }
        error={
          <p className="text-sm text-destructive">
            Не вдалося завантажити PDF.
          </p>
        }
      >
        {width > 0 &&
          Array.from({ length: numPages }, (_, index) => (
            <Page
              key={index + 1}
              pageNumber={index + 1}
              width={width}
              renderTextLayer
              renderAnnotationLayer={false}
              className="mb-4 overflow-hidden rounded-md border shadow-sm"
            />
          ))}
      </Document>
    </div>
  );
}
