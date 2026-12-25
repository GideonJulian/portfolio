import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { FaTiktok } from "react-icons/fa6";
import Button from "../common/Button";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/GideonJulian/" },
  { label: "LinkedIn", href: "https://linkedin.com/in/gideon-chinonso" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@webcoder7",
    Icon: FaTiktok,
  },
];

function entranceProps(shouldReduceMotion, delay, distance = 18) {
  return {
    initial: shouldReduceMotion ? false : { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  };
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="theme-surface bg-warm-ivory px-5 pb-14 pt-6 text-near-black lg:px-0 lg:pb-20 lg:pt-10"
    >
      <div className="mx-auto max-w-[1360px] lg:px-10">
        {/* <div className="theme-border flex flex-wrap items-center justify-between gap-1 border-b border-warm-border pb-4 lg:gap-4 lg:pb-8">
          <div className="theme-border theme-surface-alt inline-flex items-center gap-2 rounded-full border border-warm-border bg-ivory-surface px-2.5 py-1 lg:gap-2.5 lg:px-4 lg:py-1.5">
            <span
              className="anim-pulse h-2 w-2 rounded-full bg-orange-accent"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm text-near-black theme-ink lg:text-label-md">
              <span className="lg:hidden">Available for projects</span>
              <span className="hidden lg:inline">
                Available for select projects
              </span>
            </span>
          </div>
          <div className="theme-muted flex flex-wrap items-center gap-x-2 gap-y-2 font-label text-label-sm uppercase tracking-wider text-muted-light sm:gap-x-4 lg:gap-x-6 lg:tracking-widest">
            <span className="whitespace-nowrap text-[10px] lg:text-label-sm">
              <span className="lg:hidden">Frontend &amp; Fullstack</span>
              <span className="hidden lg:inline">
                Frontend &amp; Fullstack Developer
              </span>
            </span>
            <span className="hidden lg:inline">06.52° N / 3.37° E</span>
            <span className="hidden lg:inline">Ed. 2026</span>
          </div>
        </div> */}

        <div className="grid grid-cols-1 items-center gap-y-6 pt-6 lg:grid-cols-12 lg:gap-y-12 lg:pt-14">
          <motion.div
            {...entranceProps(shouldReduceMotion, 0)}
            className="order-1 flex flex-col lg:col-span-7 lg:row-start-1"
          >
            <div className="flex flex-col">
              <h1 className="font-display text-display-xl-mobile uppercase text-near-black theme-ink lg:text-display-xl">
                Gideon
              </h1>
              <div className="flex items-center gap-4 lg:pl-14">
                <span
                  className="hidden h-1 w-14 shrink-0 rounded-full bg-orange-accent lg:inline-block"
                  aria-hidden="true"
                />
                <span className="font-display text-display-xl-mobile uppercase text-orange-deep lg:text-display-xl">
                  Chinonso
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...entranceProps(shouldReduceMotion, 0.35, 12)}
            className="order-2 relative flex justify-center py-1 lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:justify-end lg:py-0"
          >
            <div className="relative ml-3 w-full max-w-[430px] lg:ml-0">
              <div
                className="absolute -right-2.5 -top-2.5 h-full w-full rounded-2xl bg-soft-peach lg:-right-4 lg:-top-4"
                aria-hidden="true"
              />
              <div className="theme-border relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-near-black bg-ivory-surface lg:aspect-[4/5]">
                <img
                  src="/heroimg.png"
                  alt="Portrait of Gideon Chinonso, Frontend and Fullstack Developer"
                  className="h-full w-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>

              <div
                className="anim-float absolute -bottom-4 -left-3 w-36 rounded-xl border border-near-black bg-near-black p-2.5 text-warm-ivory lg:-bottom-6 lg:-left-6 lg:w-44 lg:p-3.5"
                aria-hidden="true"
              >
                <svg className="h-auto w-full" viewBox="0 0 160 88" fill="none">
                  <circle cx="10" cy="10" r="3.5" fill="#FFB703" />
                  <circle cx="22" cy="10" r="3.5" fill="#E9B8A8" />
                  <circle cx="34" cy="10" r="3.5" fill="#858585" />
                  <line
                    x1="8"
                    y1="22"
                    x2="152"
                    y2="22"
                    stroke="#2E2E2E"
                    strokeWidth="1.5"
                  />
                  <rect x="8" y="32" width="54" height="6" rx="3" fill="#FFB703" />
                  <rect x="68" y="32" width="40" height="6" rx="3" fill="#F3F1EE" />
                  <rect x="18" y="46" width="84" height="6" rx="3" fill="#E9B8A8" />
                  <rect x="18" y="60" width="62" height="6" rx="3" fill="#858585" />
                  <path
                    d="M126 52 L144 64 L126 76"
                    stroke="#FFB703"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...entranceProps(shouldReduceMotion, 0.22)}
            className="order-3 flex max-w-[36rem] flex-col gap-3 lg:col-span-7 lg:row-start-2 lg:gap-4"
          >
            <p className="font-headline text-headline-lg-mobile text-pretty text-near-black theme-ink md:text-headline-md">
              Building digital products through thoughtful design and code.
            </p>
            <p className="font-body text-body-md text-pretty text-muted-light theme-muted lg:text-body-lg">
              <span className="lg:hidden">
                Frontend and fullstack developer turning ideas into fast,
                intuitive web and mobile experiences.
              </span>
              <span className="hidden lg:inline">
                I&apos;m a frontend and fullstack developer focused on turning
                ideas into fast, expressive, and intuitive web and mobile
                experiences.
              </span>
            </p>
          </motion.div>

          <div
            className="order-4 grid grid-cols-2 gap-3 lg:col-span-7 lg:row-start-3 lg:flex lg:flex-wrap lg:gap-4 lg:pt-2"
          >
            <motion.div {...entranceProps(shouldReduceMotion, 0.68)}>
              <Button
                href="#work"
                className="w-full justify-center px-3.5 py-3.5 text-label-sm lg:w-auto lg:px-7 lg:text-label-lg"
              >
                <span className="lg:hidden">View Work</span>
                <span className="hidden lg:inline">View Projects</span>
              </Button>
            </motion.div>
            <motion.div {...entranceProps(shouldReduceMotion, 0.8)}>
              <Button
                href="#contact"
                variant="outline"
                className="w-full justify-center px-3.5 py-3.5 text-label-sm lg:w-auto lg:px-7 lg:text-label-lg"
              >
                Let&apos;s Talk
              </Button>
            </motion.div>
          </div>

          <motion.div
            {...entranceProps(shouldReduceMotion, 0.88, 12)}
            className="theme-border order-5 flex flex-wrap items-center justify-between gap-5 border-t border-warm-border pt-3 lg:col-span-7 lg:row-start-4 lg:pt-6"
          >
            <nav
              aria-label="Social links"
              className="flex items-center gap-5 font-label text-label-sm text-near-black theme-ink lg:gap-6 lg:text-label-md"
            >
              {socialLinks.map((item, index) => {
                const Icon = item.Icon;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    {...entranceProps(
                      shouldReduceMotion,
                      0.98 + index * 0.1,
                      10,
                    )}
                    className="nav-link inline-flex items-center gap-1.5 transition-colors hover:text-orange-deep"
                  >
                    {Icon ? <Icon aria-hidden="true" size={14} /> : null}
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </nav>
            <motion.a
              {...entranceProps(shouldReduceMotion, 1.18, 10)}
              href="#about"
              className="theme-muted inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-muted-light transition-colors duration-state-change hover:text-orange-deep"
            >
              <span>Scroll</span>
              <ArrowDown aria-hidden="true" size={15} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
