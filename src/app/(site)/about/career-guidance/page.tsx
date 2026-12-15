import Image from "next/image";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";

const images = [
  "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fproforientation%2Fphoto_2026-10-07_09-08-26.jpg?alt=media",
  "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fproforientation%2Fphoto_2026-10-07_09-08-28.jpg?alt=media",
  "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fproforientation%2Fphoto_2026-10-07_09-08-29.jpg?alt=media",
];

export default function CareerGuidancePage() {
  return (
    <PageContainer>
      <PageHeading title="Профорієнтаційна робота" />

      <div className="grid gap-4">
        {images.map((src, index) => (
          <div
            key={src}
            className="relative aspect-video overflow-hidden rounded-lg border"
          >
            <Image
              src={src}
              alt={`Профорієнтаційна робота — фото ${index + 1}`}
              fill
              loading={index ? "lazy" : "eager"}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
