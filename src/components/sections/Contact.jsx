import Button from "../common/Button";
import ScrollAnimation from "../animations/ScrollAnimation";
import { FaTiktok } from "react-icons/fa6";

const email = "gideonchinonso77@gmail.com";
const socialLinks = [
  { label: "GitHub", href: "https://github.com/GideonJulian/" },
  { label: "LinkedIn", href: "https://linkedin.com/in/gideon-chinonso" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@webcoder7",
    Icon: FaTiktok,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="rounded-t-2xl bg-near-black pb-10 pt-14 text-warm-ivory lg:pb-12 lg:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <ScrollAnimation
          as="div"
          stagger={0.14}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-6 lg:grid-cols-12 lg:gap-12"
        >
          <span data-scroll-item className="font-label text-label-sm uppercase tracking-widest text-soft-peach lg:col-span-8 lg:row-start-1">
            05 // Contact
          </span>

          <svg
            data-scroll-item
            className="col-start-2 row-start-1 h-16 w-16 shrink-0 lg:col-span-4 lg:col-start-9 lg:row-span-5 lg:h-64 lg:w-64 lg:justify-self-end"
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="120"
              cy="120"
              r="96"
              stroke="#2E2E2E"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <g className="anim-spin" style={{ transformOrigin: "120px 120px" }}>
              <circle
                cx="120"
                cy="120"
                r="68"
                stroke="#E9B8A8"
                strokeWidth="1.5"
                strokeDasharray="10 8"
              />
              <circle cx="188" cy="120" r="6" fill="#F3F1EE" />
              <circle cx="52" cy="120" r="4" fill="#E9B8A8" />
            </g>
            <circle
              cx="120"
              cy="120"
              r="36"
              fill="#222222"
              stroke="#FFB703"
              strokeWidth="2"
            />
            <circle
              cx="120"
              cy="120"
              r="14"
              fill="#FFB703"
              className="anim-pulse"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </svg>

          <h2 data-scroll-item className="col-span-2 font-display text-display-xl-mobile text-warm-ivory lg:col-span-8 lg:row-start-2 lg:text-display-xl">
            Got a project?
            <br />
            Let&apos;s build something.
          </h2>

          <p data-scroll-item className="col-span-2 max-w-[36rem] font-body text-body-md text-muted-dark text-pretty lg:col-span-8 lg:row-start-3 lg:text-body-lg">
            I&apos;m always open to interesting products, collaborations, and
            opportunities to build meaningful digital experiences.
          </p>

          <div data-scroll-item className="col-span-2 flex flex-col gap-4 pt-2 lg:col-span-8 lg:row-start-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-4">
            <Button
              href={`mailto:${email}`}
              variant="contact"
              className="w-full justify-center px-6 py-3.5 lg:w-auto lg:px-8 lg:py-4"
            >
              Let&apos;s Work Together
            </Button>
            <a
              href={`mailto:${email}`}
              className="nav-link w-fit font-display text-body-lg font-bold text-warm-ivory underline decoration-orange-accent underline-offset-4 transition-colors hover:text-soft-peach lg:text-headline-lg-mobile lg:no-underline"
            >
              {email}
            </a>
          </div>

          <nav
            aria-label="Social links"
            data-scroll-item
            className="col-span-2 flex items-center gap-6 pt-2 font-label text-label-md text-muted-dark lg:col-span-8 lg:row-start-5 lg:gap-8 lg:pt-4"
          >
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="nav-link inline-flex items-center gap-1.5 transition-colors hover:text-warm-ivory"
              >
                {Icon ? <Icon aria-hidden="true" size={14} /> : null}
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </ScrollAnimation>
      </div>
    </section>
  );
}
