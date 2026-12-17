type Props = {
  title: string;
};

export function PageHeading({ title }: Props) {
  return (
    <h1
      id="page-heading"
      className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl scroll-mt-8 md:scroll-mt-12 3xl:scroll-mt-16"
    >
      {title}
    </h1>
  );
}
