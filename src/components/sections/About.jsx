import ScrollAnimation from "../animations/ScrollAnimation";

export default function About() {
  return (
    <ScrollAnimation
      as="section"
      id="about"
      stagger={0.14}
      className="theme-surface-alt theme-border border-t border-warm-border bg-ivory-surface py-14 text-near-black md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <div data-scroll-item className="flex flex-col gap-6 lg:col-span-5 lg:gap-10">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
                01 // About
              </span>
              <h2 className="font-display text-display-lg-mobile text-near-black theme-ink md:text-display-lg">
                A little
                <br className="hidden lg:block" /> about me.
              </h2>
            </div>

            <div className="theme-border theme-surface w-full max-w-[24rem] rounded-xl border border-warm-border bg-warm-ivory p-4 lg:p-6">
              <svg
                className="h-20 w-full lg:h-24"
                viewBox="0 0 320 96"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M44 48 C 96 14, 134 14, 160 48 C 186 82, 224 82, 276 48"
                  stroke="#171717"
                  strokeWidth="2"
                  className="anim-dash"
                />
                <circle
                  cx="44"
                  cy="48"
                  r="18"
                  fill="#E9B8A8"
                  stroke="#171717"
                  strokeWidth="2"
                />
                <circle
                  cx="44"
                  cy="48"
                  r="6"
                  fill="#FFB703"
                  className="anim-pulse"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
                <rect
                  x="136"
                  y="24"
                  width="48"
                  height="48"
                  rx="10"
                  fill="#171717"
                />
                <path
                  d="M150 42 L144 48 L150 54 M170 42 L176 48 L170 54 M163 39 L157 57"
                  stroke="#FFB703"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="276"
                  cy="48"
                  r="18"
                  fill="#FFB703"
                  stroke="#171717"
                  strokeWidth="2"
                />
                <path
                  d="M269 48 L274 53 L284 43"
                  stroke="#171717"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div data-scroll-item className="theme-muted flex flex-col gap-6 text-muted-light lg:col-span-7 lg:gap-8 lg:pt-8">
            <p className="font-headline text-headline-lg-mobile text-near-black theme-ink text-pretty md:text-headline-md">
              I started programming at 15 out of curiosity for how design and{" "}
              <span className="lg:hidden">code</span>
              <span className="hidden lg:inline">engineering</span> meet on the
              web.
            </p>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <p className="font-body text-body-md text-pretty">
                Over the past three years, I&apos;ve focused on building digital
                products with clean interfaces, thoughtful interactions, and
                reliable frontend and fullstack architecture.
              </p>
              <p className="hidden font-body text-body-md text-pretty lg:block">
                I enjoy solving practical product problems, collaborating
                closely with designers and engineers, and continuously learning
                modern tools to ship better software.
              </p>
            </div>

            <div className="theme-border grid grid-cols-3 gap-3 border-t border-warm-border pt-5 sm:gap-6 lg:pt-8">
              <div className="flex flex-col gap-1">
                <span className="font-display text-body-lg font-bold text-near-black theme-ink lg:text-headline-lg">
                  Age 15
                </span>
                <span className="font-label text-label-sm lg:text-label-md">Started</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-body-lg font-bold text-orange-deep lg:text-headline-lg">
                  3+ Yrs
                </span>
                <span className="font-label text-label-sm lg:text-label-md">Experience</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-body-lg font-bold text-near-black theme-ink lg:text-headline-lg">
                  Teams
                </span>
                <span className="font-label text-label-sm lg:text-label-md">Products</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollAnimation>
  );
}
