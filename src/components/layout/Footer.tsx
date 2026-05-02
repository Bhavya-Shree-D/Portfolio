export default function Footer() {
  return (
    <footer className="py-10 border-t border-muted/20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="xl:pl-16 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-jetbrains text-[10px] text-muted/60 tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} Bhavya Shree D
          </p>
          <p className="font-jetbrains text-[10px] text-muted/60 tracking-[0.2em] uppercase">
            Crafted with Next.js & Care
          </p>
        </div>
      </div>
    </footer>
  );
}