import { PageContainer } from "@/components/shared/page-container";
import { PageHeading } from "@/components/shared/page-heading";
import { VideoPlayer } from "@/components/shared/media/video-player";
import { YouTubeEmbed } from "@/components/shared/media/youtube-embed";
import { PageHeading2 } from "@/components/shared/page-heading-2";
import { ImageGallery } from "@/components/shared/media/image-gallery";
import { PdfViewer } from "@/components/shared/pdf-viewer";

const images1 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2024-03-26_13-21-38.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2024-03-26_13-21-48.webp?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2024-03-26_13-21-51.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2024-03-26_13-21-47.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2024-03-26_13-21-49.jpg?alt=media",
  },
];
const images2 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-11.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-14.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-17.jpg?alt=media",
  },
];
const images3 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-18.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-20.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-22.jpg?alt=media",
  },
];
const images4 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-24.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-25.jpg?alt=media",
  },
];
const images5 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-27.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-29.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-31.jpg?alt=media",
  },
];
const images6 = [
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-33.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-37.jpg?alt=media",
  },
  {
    url: "https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fphoto_2023-02-24_01-20-40.jpg?alt=media",
  },
];

export default function MtbPage() {
  return (
    <PageContainer>
      <PageHeading title="Матеріальна база" />
      <section>
        <VideoPlayer
          src="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fmaterial-base.mp4?alt=media"
          poster="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fmaterial-base-thumbnail.webp?alt=media"
        />
      </section>
      <hr />
      <section className="space-y-4">
        <PageHeading2 title="Відео огляд матеріальної бази" />
        <YouTubeEmbed
          videoId="O0nMBVz2680"
          title="Відео огляд матеріальної бази"
          poster="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fmtb-video-a4-thumbnail.jpg?alt=media"
        />
      </section>
      <hr />
      <section>
        <ImageGallery images={images1} />
      </section>
      <hr />
      <section>
        <ImageGallery images={images2} />
      </section>
      <hr />
      <section>
        <ImageGallery images={images3} />
      </section>
      <hr />
      <section>
        <ImageGallery images={images4} />
      </section>
      <hr />
      <section>
        <ImageGallery images={images5} />
      </section>
      <hr />
      <section>
        <ImageGallery images={images6} />
      </section>
      <hr />
      <section>
        <PdfViewer url="https://firebasestorage.googleapis.com/v0/b/fdo-gnpu.appspot.com/o/about%2Fmaterial-base%2Fcertificate-UTalk.pdf?alt=media" />
      </section>
    </PageContainer>
  );
}
