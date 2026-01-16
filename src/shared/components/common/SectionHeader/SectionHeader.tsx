export default function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl md:text-4xl font-bold text-primary">{title}</h1>
      <p className="text-base md:text-lg text-text-muted">{description}</p>
    </div>
  );
}
