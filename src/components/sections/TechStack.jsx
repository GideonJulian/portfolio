import ScrollAnimation from "../animations/ScrollAnimation";

function TechnologyIcon({ type, className }) {
  const sharedProps = {
    className: `h-5 w-5 shrink-0 lg:h-7 lg:w-7 ${className}`,
    viewBox: "0 0 24 24",
  };

  switch (type) {
    case "react":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "next":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8l7 9V8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path
            d="M10 11v5a2 2 0 0 1-2 2H7m7-7h2.5a1.5 1.5 0 0 1 0 3H15a1.5 1.5 0 0 0 0 3H17"
            strokeLinecap="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path
            d="M7 10h5m-2.5 0v7m5-7h2.5a1.5 1.5 0 0 1 0 3H15a1.5 1.5 0 0 0 0 3H17"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...sharedProps} fill="currentColor">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.6-2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.6-2z" />
        </svg>
      );
    case "mobile":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <circle cx="12" cy="18" r="1" fill="currentColor" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "expo":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 4L4 19h4l4-7.5L16 19h4L12 4z" strokeLinejoin="round" />
        </svg>
      );
    case "node":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
          <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            d="M4 12h8m-8 0c0-3 2-5 4.5-5S13 9 13 12m-9 0c0 3 2 5 4.5 5 1.5 0 2.8-.6 3.6-1.5M15 8l5 8m0-8l-5 8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "firebase":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 17L8 5l4 7 4-5 2 10-6 4-6-4z" strokeLinejoin="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" strokeLinejoin="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3c3.5 3.5 5 7 5 10.5a5 5 0 0 1-10 0C7 10 8.5 6.5 12 3z" />
          <path d="M12 18v3" />
        </svg>
      );
    case "git":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="17" cy="8" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <path d="M7 8.2v7.6M9.2 6.5C13 6.5 17 10 17 10.2" />
        </svg>
      );
    case "github":
      return (
        <svg {...sharedProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    default:
      return null;
  }
}

const frontendTechnologies = [
  { name: "React.js", type: "react", color: "text-soft-peach" },
  { name: "Next.js", type: "next", color: "text-warm-ivory" },
  { name: "JavaScript", type: "javascript", color: "text-orange-accent" },
  { name: "TypeScript", type: "typescript", color: "text-soft-peach" },
  { name: "Tailwind CSS", type: "tailwind", color: "text-orange-accent" },
  { name: "React Native", type: "mobile", color: "text-soft-peach" },
  { name: "Expo", type: "expo", color: "text-warm-ivory" },
];

const backendTechnologies = [
  { name: "Node.js", type: "node", color: "text-soft-peach" },
  { name: "Express.js", type: "express", color: "text-warm-ivory" },
  { name: "Firebase", type: "firebase", color: "text-orange-accent" },
  { name: "Supabase", type: "supabase", color: "text-soft-peach" },
  { name: "MongoDB", type: "mongodb", color: "text-soft-peach" },
  { name: "Git", type: "git", color: "text-orange-accent" },
  { name: "GitHub", type: "github", color: "text-warm-ivory" },
];

const marqueeFromLeft = { autoAlpha: 0, x: -32, y: 20 };
const marqueeFromRight = { autoAlpha: 0, x: 32, y: 20 };
const marqueeTo = {
  autoAlpha: 1,
  x: 0,
  y: 0,
  duration: 1,
  ease: "power3.out",
};

function MarqueeRow({ technologies, direction }) {
  const trackClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";

  function renderItems() {
    return technologies.map((technology, index) => (
      <div
        key={`${technology.name}-${index}`}
        className="flex shrink-0 items-center gap-2.5 rounded-full border border-dark-border bg-dark-elevated px-4 py-2.5 transition-colors duration-state-change hover:border-orange-accent lg:gap-3.5 lg:px-6 lg:py-4"
      >
        <TechnologyIcon
          type={technology.type}
          className={technology.color}
        />
        <span className="font-label text-label-md text-warm-ivory lg:text-label-lg">
          {technology.name}
        </span>
      </div>
    ));
  }

  return (
    <div className="marquee-row w-full overflow-hidden">
      <div className={trackClass}>
        <div className="flex shrink-0 gap-3 px-2.5 lg:gap-5">
          {renderItems()}
        </div>
        <div
          className="flex shrink-0 gap-3 px-2.5 lg:gap-5"
          aria-hidden="true"
        >
          {renderItems(true)}
        </div>
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      id="stack"
      className="overflow-hidden rounded-t-2xl bg-near-black py-14 text-warm-ivory lg:py-24"
    >
      <div className="mx-auto mb-8 max-w-[1360px] px-5 lg:mb-12 lg:px-10">
        <ScrollAnimation
          as="div"
          stagger={0.14}
          className="grid grid-cols-1 items-end gap-2 border-b border-dark-border pb-6 lg:grid-cols-12 lg:gap-6 lg:pb-10"
        >
          <div data-scroll-item className="flex flex-col gap-2 lg:col-span-7 lg:gap-3">
            <span className="font-label text-label-sm uppercase tracking-widest text-soft-peach">
              03 // Capabilities
            </span>
            <h2 className="font-display text-display-lg-mobile text-warm-ivory lg:text-display-lg">
              My digital toolkit.
            </h2>
          </div>
          <p data-scroll-item className="font-body text-body-sm text-muted-dark text-pretty lg:col-span-5 lg:text-body-lg">
            Technologies I use to turn ideas into functional digital
            experiences.
          </p>
        </ScrollAnimation>
      </div>

      <div className="flex flex-col gap-3.5 lg:gap-5">
        <ScrollAnimation
          as="div"
          from={marqueeFromLeft}
          to={marqueeTo}
        >
          <MarqueeRow technologies={frontendTechnologies} direction="left" />
        </ScrollAnimation>
        <ScrollAnimation
          as="div"
          from={marqueeFromRight}
          to={marqueeTo}
          delay={0.14}
        >
          <MarqueeRow technologies={backendTechnologies} direction="right" />
        </ScrollAnimation>
      </div>
    </section>
  );
}
