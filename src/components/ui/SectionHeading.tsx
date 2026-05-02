export default function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-6 mb-16">
      <span className="font-jetbrains text-xs text-gold tracking-widest">
        {index}
      </span>
      <div className="h-px flex-1 bg-muted opacity-30" />
      <span className="font-jetbrains text-xs text-muted tracking-widest uppercase">
        {title}
      </span>
    </div>
  );
}