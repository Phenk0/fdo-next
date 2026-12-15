"use client";

import dynamic from "next/dynamic";

type Props = {
  url: string;
};

const PdfViewerClient = dynamic(
  () => import("./pdf-viewer-client").then((mod) => mod.PdfViewerClient),
  {
    ssr: false,
    loading: () => (
      <p className="text-sm text-muted-foreground">Завантаження PDF...</p>
    ),
  },
);

export function PdfViewer({ url }: Props) {
  return <PdfViewerClient url={url} />;
}
