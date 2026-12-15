type Props = {
  title: string;
};

export function PageHeading3({ title }: Props) {
  return (
    <h2 className="text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl">
      {title}
    </h2>
  );
}
