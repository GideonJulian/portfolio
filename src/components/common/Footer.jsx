export default function Footer() {
  return (
    <footer className="bg-near-black px-5 pb-12 text-warm-ivory md:px-10">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-dark-border pt-8 font-label text-label-md text-muted-dark">
        <span>
          © {new Date().getFullYear()} Gideon Chinonso · WebCoderX
        </span>
        <span>Frontend &amp; Fullstack Developer</span>
      </div>
    </footer>
  );
}
