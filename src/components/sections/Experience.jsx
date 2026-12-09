import ScrollAnimation from "../animations/ScrollAnimation";

const experiences = [
  {
    number: "01",
    category: "Product Engineering",
    company: "Plexiweb",
    role: "Frontend Developer",
    description:
      "Building responsive web interfaces, reusable UI architectures, and interactive frontend experiences with strong attention to visual craft.",
  },
  {
    number: "02",
    category: "Internship",
    company: "HNG",
    role: "Frontend Developer Intern",
    description:
      "Worked through fast-paced engineering sprints, collaborating across design and backend teams to ship production-ready frontend features.",
    offset: true,
  },
  {
    number: "03",
    category: "Collaboration",
    company: "LuckyWho",
    role: "Collaborative Software Developer",
    description:
      "Co-developed a collaborative software product with a multidisciplinary team, owning frontend architecture, shared state, and UI polish.",
  },
];

function CareerIllustration({ className, scrollItem = false }) {
  return (
    <svg
      data-scroll-item={scrollItem ? "" : undefined}
      className={className}
      viewBox="0 0 120 72"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 56 L48 24 L78 42 L108 14"
        stroke="#171717"
        strokeWidth="2"
        className="anim-dash"
      />
      <circle
        cx="12"
        cy="56"
        r="5"
        fill="#E9B8A8"
        stroke="#171717"
        strokeWidth="1.5"
      />
      <circle cx="48" cy="24" r="5" fill="#171717" />
      <circle
        cx="78"
        cy="42"
        r="5"
        fill="#E9B8A8"
        stroke="#171717"
        strokeWidth="1.5"
      />
      <circle
        cx="108"
        cy="14"
        r="6"
        fill="#FFB703"
        className="anim-pulse"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </svg>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="theme-surface bg-warm-ivory py-14 text-near-black lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <ScrollAnimation
          as="div"
          stagger={0.14}
          className="theme-border grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-3 border-b border-warm-border pb-8 lg:grid-cols-12 lg:gap-8 lg:pb-14"
        >
          <div data-scroll-item className="flex flex-col gap-2 lg:col-span-7 lg:gap-4">
            <div className="inline-flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full bg-orange-accent"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
                04 // Career Overview
              </span>
            </div>
            <h2 className="font-display text-display-lg-mobile text-near-black theme-ink md:text-display-lg">
              Where I&apos;ve
              <br className="lg:hidden" /> worked.
            </h2>
          </div>

          <CareerIllustration
            className="h-12 w-20 shrink-0 lg:hidden"
            scrollItem
          />

          <div data-scroll-item className="hidden items-center justify-between gap-6 lg:col-span-5 lg:flex">
            <p className="theme-muted max-w-[20rem] font-body text-body-md text-muted-light text-pretty">
              Product engineering, team sprints, and collaborative software
              builds.
            </p>
            <CareerIllustration className="h-16 w-28 shrink-0" />
          </div>
        </ScrollAnimation>

        <div className="theme-border flex flex-col divide-y divide-warm-border">
          {experiences.map((experience, index) => (
            <ScrollAnimation
              as="article"
              key={experience.number}
              stagger={0.12}
              delay={index * 0.14}
              className={`grid grid-cols-1 items-center gap-2 py-7 lg:grid-cols-12 lg:gap-6 lg:py-12 ${
                experience.offset ? "lg:pl-[8.333333%]" : ""
              }`}
            >
              <div data-scroll-item className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-start">
                <span className="font-display text-headline-lg-mobile tabular-nums text-orange-deep lg:text-headline-md">
                  {experience.number}
                </span>
                <span className="theme-muted text-right font-label text-label-sm uppercase tracking-wider text-muted-light lg:text-label-md">
                  {experience.category}
                </span>
              </div>
              <div data-scroll-item className="lg:col-span-4">
                <h3 className="font-display text-headline-lg-mobile text-near-black theme-ink md:text-headline-md">
                  {experience.company}
                </h3>
              </div>
              <div data-scroll-item className="flex flex-col gap-2 lg:col-span-5">
                <span className="font-label text-label-md text-orange-deep lg:text-label-lg">
                  {experience.role}
                </span>
                <p className="theme-muted font-body text-body-sm text-muted-light text-pretty lg:text-body-md">
                  {experience.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
