import { NewsArchive } from "@/features/news/components/news-archive";
import { SuspenseRectangle } from "@/components/shared/suspense-rectangle";

type Props = {
  searchParams: Promise<{
    tags?: string | string[];
    page?: string | string[];
  }>;
};

export default function NewsPage({ searchParams }: Props) {
  return (
    <SuspenseRectangle>
      <NewsArchive searchParams={searchParams} />
    </SuspenseRectangle>
  );
}
