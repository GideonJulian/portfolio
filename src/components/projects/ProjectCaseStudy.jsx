import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import ScrollAnimation from "../animations/ScrollAnimation";
import { projects } from "../../data/projects";

function SectionHeading({ number, eyebrow, title, children }) {
  return (
    <div className="theme-border mb-8 grid grid-cols-1 gap-5 border-b border-warm-border pb-6 md:grid-cols-12 md:items-end md:pb-8">
      <div className="flex flex-col gap-2 md:col-span-7">
        <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
          {number} // {eyebrow}
        </span>
        <h2 className="font-display text-headline-lg-mobile text-near-black theme-ink md:text-display-lg-mobile lg:text-display-lg">
          {title}
        </h2>
      </div>
      {children && (
        <p className="theme-muted max-w-[36rem] font-body text-body-sm text-muted-light text-pretty md:col-span-5 md:justify-self-end md:text-body-md">
          {children}
        </p>
      )}
    </div>
  );
}

function ProjectHero({ project }) {
  const shouldReduceMotion = useReducedMotion();
  const preview = project.gallery[0];
  const transition = (delay) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.95,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="theme-surface overflow-hidden bg-warm-ivory px-5 pb-12 pt-9 text-near-black md:px-10 md:pb-20 md:pt-14 lg:pb-24">
      <div className="mx-auto max-w-[1360px]">
        <motion.div
          {...transition(0)}
          className="mb-9 flex items-center justify-between gap-4 md:mb-14"
        >
          <Link
            to="/#work"
            className="nav-link inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-near-black theme-ink md:text-label-md"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Selected work
          </Link>
          <span className="font-label text-label-sm uppercase tracking-widest text-muted-light theme-muted">
            Project {project.number} / {String(projects.length).padStart(2, "0")}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col lg:col-span-7">
            <motion.p
              {...transition(0.12)}
              className="mb-4 font-label text-label-sm uppercase tracking-widest text-orange-deep md:mb-6 md:text-label-md"
            >
              {project.category}
            </motion.p>
            <motion.h1
              {...transition(0.25)}
              className="max-w-4xl font-display text-[clamp(2.75rem,10vw,6.25rem)] font-bold leading-[0.98] tracking-[-0.055em] text-near-black theme-ink"
            >
              {project.name}
              <span className="text-orange-deep">.</span>
            </motion.h1>
            <motion.p
              {...transition(0.4)}
              className="theme-muted mt-5 max-w-[42rem] font-body text-body-md leading-relaxed text-muted-light text-pretty md:mt-7 md:text-body-lg"
            >
              {project.description}
            </motion.p>
            <motion.div
              {...transition(0.52)}
              className="mt-7 flex flex-wrap items-center gap-5 md:mt-9"
            >
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-accent px-5 py-3 font-label text-label-md text-near-black transition-colors hover:bg-near-black hover:text-warm-ivory"
                >
                  Visit live project <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ) : (
                <span className="font-label text-label-sm text-muted-light theme-muted">
                  Live project link not provided
                </span>
              )}
            </motion.div>
          </div>

          <motion.div
            {...transition(0.35)}
            className="relative lg:col-span-5 lg:col-start-8"
          >
            <div className="absolute -right-2 -top-2 h-full w-full rounded-2xl bg-orange-accent md:-right-4 md:-top-4" />
            <div className="theme-border theme-surface-alt relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-near-black bg-ivory-surface p-3 md:p-5">
              {preview ? (
                <img
                  src={preview.src}
                  alt={preview.alt}
                  fetchPriority="high"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-warm-border p-5 md:p-8">
                  <span className="font-label text-label-sm uppercase tracking-widest text-muted-light theme-muted">
                    Case study / {project.number}
                  </span>
                  <div className="relative z-10">
                    <p className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
                      {project.category}
                    </p>
                    <p className="mt-2 font-display text-4xl font-bold tracking-[-0.06em] text-near-black theme-ink md:text-6xl">
                      {project.name}
                      <span className="text-orange-deep">.</span>
                    </p>
                  </div>
                  <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full border border-warm-border md:h-64 md:w-64" />
                  <div className="absolute -bottom-9 -right-4 h-32 w-32 rounded-full border border-orange-accent md:h-44 md:w-44" />
                  <span className="relative z-10 font-label text-label-sm text-muted-light theme-muted">
                    Project preview not supplied
                  </span>
                </div>
              )}
            </div>
            <p className="theme-muted mt-3 text-right font-label text-label-sm uppercase tracking-wider text-muted-light">
              {preview ? preview.caption : "Preview asset to be added"}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectOverview({ project }) {
  return (
    <section className="theme-surface bg-warm-ivory px-5 py-14 text-near-black md:px-10 md:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
        <ScrollAnimation as="div" className="md:col-span-5">
          <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
            01 // Why I built it
          </span>
          <h2 className="mt-3 font-display text-headline-lg-mobile text-near-black theme-ink md:text-display-lg-mobile">
            The problem.
          </h2>
        </ScrollAnimation>
        <ScrollAnimation as="div" className="md:col-span-7 md:pt-8">
          <p className="theme-muted max-w-[42rem] font-body text-body-md leading-relaxed text-muted-light text-pretty md:text-body-lg">
            {project.problem}
          </p>
        </ScrollAnimation>
      </div>
    </section>
  );
}

function ProjectContributions({ project }) {
  return (
    <section className="theme-surface-alt theme-border border-y border-warm-border bg-ivory-surface px-5 py-14 text-near-black md:px-10 md:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <ScrollAnimation as="div" className="lg:col-span-5">
          <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
            02 // My role
          </span>
          <h2 className="mt-3 font-display text-headline-lg-mobile text-near-black theme-ink md:text-display-lg-mobile">
            My role.
          </h2>
          <p className="mt-5 font-label text-label-lg text-orange-deep">
            {project.role}
          </p>
          <p className="theme-muted mt-3 max-w-[32rem] font-body text-body-sm leading-relaxed text-muted-light text-pretty md:text-body-md">
            {project.contribution}
          </p>
        </ScrollAnimation>

        <ScrollAnimation
          as="div"
          stagger={0.14}
          className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7"
        >
          <div data-scroll-item>
            <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
              03 // Challenge &amp; solution
            </span>
            <div className="theme-border mt-4 border-t border-warm-border pt-4">
              <h3 className="font-display text-headline-md text-near-black theme-ink">
                The challenge
              </h3>
              <p className="theme-muted mt-3 font-body text-body-sm leading-relaxed text-muted-light text-pretty md:text-body-md">
                {project.challenge}
              </p>
            </div>
            <div className="mt-6 border-l-2 border-orange-accent pl-5 md:pl-7">
              <h3 className="font-display text-headline-md text-near-black theme-ink">
                The solution
              </h3>
              <p className="theme-muted mt-3 font-body text-body-sm leading-relaxed text-muted-light text-pretty md:text-body-md">
                {project.solution}
              </p>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}

function TechnologyStack({ technologies }) {
  return (
    <section className="theme-surface bg-warm-ivory px-5 py-14 text-near-black md:px-10 md:py-20">
      <div className="mx-auto max-w-[1360px]">
        <ScrollAnimation
          as="div"
          stagger={0.1}
          className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start"
        >
          <div data-scroll-item className="md:col-span-4">
            <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
              04 // Tech stack
            </span>
            <h2 className="mt-3 font-display text-headline-lg-mobile text-near-black theme-ink md:text-headline-lg">
              Technologies.
            </h2>
          </div>
          <div
            data-scroll-item
            className="theme-border flex flex-wrap gap-2 border-y border-warm-border py-5 md:col-span-8 md:py-6"
          >
            {technologies.length ? (
              technologies.map((technology) => (
                <span
                  key={technology}
                  className="theme-border theme-surface-alt rounded-full border border-warm-border bg-ivory-surface px-3 py-1.5 font-label text-label-sm text-near-black theme-ink md:text-label-md"
                >
                  {technology}
                </span>
              ))
            ) : null}
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}

function ProjectGallery({ project }) {
  return (
    <section className="theme-surface-alt theme-border border-y border-warm-border bg-ivory-surface px-5 py-14 text-near-black md:px-10 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <ScrollAnimation as="div" stagger={0.12}>
          <SectionHeading
            number="05"
            eyebrow="Screenshots"
            title="Product in use."
          />
          {project.gallery.length ? (
            <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:gap-7">
              {project.gallery.map((image, index) => (
                <figure
                  key={image.src}
                  data-scroll-item
                  className={`theme-border theme-surface overflow-hidden rounded-xl border border-warm-border bg-warm-ivory p-2 md:p-3 ${
                    index === 0
                      ? "md:col-span-8"
                      : "md:col-span-4 md:mt-16"
                  }`}
                >
                  <div className="flex min-h-48 items-center justify-center overflow-hidden rounded-lg bg-ivory-surface md:min-h-64">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto max-h-[75vh] w-full object-contain transition-transform duration-500 ease-image-hover hover:scale-[1.015]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 px-2 pb-1 pt-3 font-label text-label-sm text-muted-light theme-muted">
                    <span>{image.caption}</span>
                    <span className="tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div
              data-scroll-item
              className="theme-border border-y border-warm-border py-7 font-body text-body-sm leading-relaxed text-muted-light theme-muted md:py-9 md:text-body-md"
            >
              Project screenshots needed — no confirmed screenshots for{" "}
              {project.name} are included in the local project assets yet.
            </div>
          )}
        </ScrollAnimation>
      </div>
    </section>
  );
}

function ProjectNavigation({ project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <section className="bg-near-black px-5 py-12 text-warm-ivory md:px-10 md:py-20">
      <div className="mx-auto max-w-[1360px]">
        <ScrollAnimation as="div">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
            <div>
              <span className="font-label text-label-sm uppercase tracking-widest text-orange-accent">
                Keep exploring
              </span>
              <h2 className="mt-2 font-display text-headline-lg-mobile text-warm-ivory md:text-display-lg-mobile">
                More selected work.
              </h2>
            </div>
            <Link
              to="/#work"
              className="nav-link inline-flex items-center gap-2 font-label text-label-md text-warm-ivory"
            >
              All projects <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="theme-border grid grid-cols-1 border-y border-dark-border md:grid-cols-2">
            {previous ? (
              <Link
                to={`/projects/${previous.slug}`}
                data-scroll-item
                className="group flex items-center gap-4 border-b border-dark-border py-5 md:border-b-0 md:py-7 md:pr-8"
              >
                <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-dark-elevated md:h-24 md:w-36">
                  {previous.gallery[0] ? (
                    <img
                      src={previous.gallery[0].src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-xl font-bold text-orange-accent">
                      {previous.name}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase tracking-wider text-muted-dark">
                    Previous project
                  </span>
                  <p className="mt-1 truncate font-display text-headline-md text-warm-ivory transition-colors group-hover:text-orange-accent">
                    {previous.name}
                  </p>
                </div>
                <ArrowLeft
                  aria-hidden="true"
                  className="ml-auto shrink-0 text-orange-accent transition-transform group-hover:-translate-x-1"
                  size={20}
                />
              </Link>
            ) : (
              <div className="hidden md:block md:border-r md:border-dark-border" />
            )}
            {next ? (
              <Link
                to={`/projects/${next.slug}`}
                data-scroll-item
                className="group flex items-center gap-4 py-5 md:justify-end md:py-7 md:pl-8"
              >
                <ArrowRight
                  aria-hidden="true"
                  className="hidden shrink-0 text-orange-accent transition-transform group-hover:translate-x-1 md:block"
                  size={20}
                />
                <div className="min-w-0 md:text-right">
                  <span className="font-label text-label-sm uppercase tracking-wider text-muted-dark">
                    Next project
                  </span>
                  <p className="mt-1 truncate font-display text-headline-md text-warm-ivory transition-colors group-hover:text-orange-accent">
                    {next.name}
                  </p>
                </div>
                <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-dark-elevated md:h-24 md:w-36">
                  {next.gallery[0] ? (
                    <img
                      src={next.gallery[0].src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-xl font-bold text-orange-accent">
                      {next.name}
                    </span>
                  )}
                </div>
              </Link>
            ) : (
              <Link
                to="/#work"
                data-scroll-item
                className="group flex items-center justify-end gap-4 py-5 md:py-7 md:pl-8"
              >
                <span className="font-label text-label-md text-warm-ivory transition-colors group-hover:text-orange-accent">
                  Back to all projects
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="text-orange-accent transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Link>
            )}
          </div>
          <div className="pt-6">
            <Link
              to="/#work"
              className="nav-link inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-muted-dark transition-colors hover:text-warm-ivory"
            >
              <ArrowDown aria-hidden="true" size={14} />
              Return to selected work
            </Link>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}

export default function ProjectCaseStudy({ slug }) {
  const project = projects.find((item) => item.slug === slug);

  if (!project) return null;

  return (
    <div className="theme-surface min-h-screen bg-warm-ivory text-near-black antialiased selection:bg-orange-accent selection:text-near-black">
      <Navbar />
      <main>
        <ProjectHero project={project} />
        <ProjectOverview project={project} />
        <ProjectContributions project={project} />
        <TechnologyStack technologies={project.technologies} />
        <ProjectGallery project={project} />
        <ProjectNavigation project={project} />
      </main>
      <Footer />
    </div>
  );
}
