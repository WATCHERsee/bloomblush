export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-blush/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:text-left md:px-8">
        <a href="#home" className="font-display text-lg font-semibold text-ink">
          Bloom <span className="text-terracotta">&amp;</span> Blush
        </a>
        <p className="font-sans text-xs text-ink-soft">
          © {year} Bloom &amp; Blush Studio. Made with soft edges.
        </p>
        <div className="flex gap-6 font-sans text-xs font-medium text-ink-soft">
          <a href="#services" className="nav-link hover:text-ink">Services</a>
          <a href="#gallery" className="nav-link hover:text-ink">Gallery</a>
          <a href="#about" className="nav-link hover:text-ink">About</a>
          <a href="#booking" className="nav-link hover:text-ink">Booking</a>
        </div>
      </div>
    </footer>
  );
}
