type Props = {
  title: string;
};

export function PageHeading2({ title }: Props) {
  return (
    <h2 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
      {title}
    </h2>
  );
}
