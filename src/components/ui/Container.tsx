export default function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-6xl mx-auto px-6 md:px-12 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}