export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-5 py-10 text-sm md:px-8">
        <p>© {new Date().getFullYear()} Prem Gore, Pune</p>
        <p className="text-white/60">Built with Next.js and Three.js. Hosted on Vercel.</p>
      </div>
    </footer>
  );
}
