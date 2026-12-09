import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import Button from "../common/Button";

function getClosestCardIndex(track) {
  const cards = Array.from(track.children);
  if (cards.length === 0) return 0;

  const trackStyle = window.getComputedStyle(track);
  const snapPoint =
    track.getBoundingClientRect().left +
    track.clientLeft +
    Number.parseFloat(trackStyle.paddingLeft);

  return cards.reduce(
    (closest, card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - snapPoint);
      return distance < closest.distance ? { index, distance } : closest;
    },
    { index: 0, distance: Number.POSITIVE_INFINITY },
  ).index;
}

export default function ProjectCarousel({
  projects,
  activeIndex,
  onActiveIndexChange,
}) {
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const total = projects.length;

  function updateActiveIndex(event) {
    const nextIndex = getClosestCardIndex(event.currentTarget);
    if (activeIndex !== nextIndex) onActiveIndexChange(nextIndex);
  }

  function moveTo(index) {
    const track = trackRef.current;
    const card = track?.children[index];
    if (!track || !card) return;

    const trackStyle = window.getComputedStyle(track);
    const leftPadding = Number.parseFloat(trackStyle.paddingLeft);
    const targetLeft =
      track.scrollLeft +
      card.getBoundingClientRect().left -
      track.getBoundingClientRect().left -
      track.clientLeft -
      leftPadding;

    track.scrollTo({
      left: targetLeft,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-label="Selected projects"
        aria-roledescription="carousel"
        tabIndex={0}
        onScroll={updateActiveIndex}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-accent lg:mx-0"
      >
        {projects.map((project, index) => (
          <article
            key={project.slug}
            aria-label={`${index + 1} of ${total}: ${project.name}`}
            aria-roledescription="slide"
            className="theme-border theme-surface-alt flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col gap-4 rounded-xl border border-warm-border bg-ivory-surface p-4"
          >
            <div className="theme-border theme-surface-alt overflow-hidden rounded-lg border border-warm-border bg-ivory-surface">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="block aspect-[16/10] w-full object-contain object-center"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-headline-md tabular-nums text-orange-deep">
                {project.number}
              </span>
              <span className="theme-muted text-right font-label text-label-sm uppercase tracking-wider text-muted-light">
                {project.category}
              </span>
            </div>
            <h3 className="font-headline text-headline-lg-mobile text-near-black theme-ink">
              {project.name}
            </h3>
            <p className="theme-muted font-body text-body-sm text-muted-light text-pretty">
              {project.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="theme-border rounded-full border border-warm-border px-2.5 py-1 font-label text-label-sm text-near-black theme-ink"
                >
                  {technology}
                </span>
              ))}
            </div>
            <Button
              to={`/projects/${project.slug}`}
              variant="dark"
              className="w-full justify-center py-2.5 text-label-md"
            >
              View Project
            </Button>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Previous project"
            disabled={activeIndex === 0}
            onClick={() => moveTo(activeIndex - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-near-black text-near-black transition-colors hover:border-orange-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            aria-label="Next project"
            disabled={activeIndex === total - 1}
            onClick={() => moveTo(activeIndex + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-accent text-near-black transition-colors hover:bg-near-black hover:text-warm-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
