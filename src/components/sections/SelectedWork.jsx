import { useState } from "react";
import ScrollAnimation from "../animations/ScrollAnimation";
import ProjectCard from "../projects/ProjectCard";
import ProjectCarousel from "../projects/ProjectCarousel";
import { projects } from "../../data/projects";

export default function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="work"
      className="theme-surface theme-border border-t border-warm-border bg-warm-ivory py-14 text-near-black lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <ScrollAnimation
          as="div"
          stagger={0.14}
          className="mb-6 flex flex-col gap-4 lg:hidden"
        >
          <div data-scroll-item className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
                02 // Portfolio
              </span>
              <h2 className="font-display text-[30px] leading-9 tracking-[-0.025em] text-near-black theme-ink">
                Selected work.
              </h2>
            </div>
            <span
              aria-live="polite"
              className="whitespace-nowrap font-display text-[24px] leading-7 tabular-nums text-orange-deep"
            >
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <p data-scroll-item className="theme-muted font-body text-body-sm text-muted-light text-pretty">
            Swipe horizontally or use the controls to explore projects.
          </p>
          <div
            data-scroll-item
            role="progressbar"
            aria-label="Project carousel progress"
            aria-valuemin={1}
            aria-valuemax={projects.length}
            aria-valuenow={activeIndex + 1}
            className="h-1 w-full overflow-hidden rounded-full bg-warm-border"
          >
            <div
              className="project-carousel-progress h-full rounded-full bg-orange-accent transition-[width] duration-state-change"
              style={{
                width: `${((activeIndex + 1) / projects.length) * 100}%`,
              }}
            />
          </div>
        </ScrollAnimation>

        <ScrollAnimation as="div" className="lg:hidden">
          <ProjectCarousel
            projects={projects}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
          />
        </ScrollAnimation>

        <div className="hidden flex-col gap-20 lg:flex lg:gap-28">
          <ScrollAnimation
            as="div"
            stagger={0.14}
            className="theme-border grid grid-cols-1 items-end gap-6 border-b border-warm-border pb-10 md:grid-cols-12"
          >
            <div data-scroll-item className="flex flex-col gap-3 md:col-span-7">
              <span className="font-label text-label-sm uppercase tracking-widest text-orange-deep">
                02 // Portfolio
              </span>
              <h2 className="font-display text-display-lg-mobile text-near-black theme-ink md:text-display-lg">
                Selected work.
              </h2>
            </div>
            <p data-scroll-item className="theme-muted font-body text-body-md text-muted-light text-pretty md:col-span-5 md:text-body-lg">
              A collection of digital products and web experiences I&apos;ve
              helped design and engineer.
            </p>
          </ScrollAnimation>

          <div className="flex flex-col gap-20 lg:gap-28">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
