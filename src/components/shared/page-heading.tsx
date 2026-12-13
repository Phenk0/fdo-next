type Props = {
  title: string;
};

export function PageHeading({ title }: Props) {
  return (
    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
      {title}
    </h1>
  );
}
