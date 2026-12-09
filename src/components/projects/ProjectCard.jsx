import Button from "../common/Button";
import ScrollAnimation from "../animations/ScrollAnimation";

function ProjectImage({ project, aspect = "aspect-[16/10]", className = "" }) {
  return (
    <div
      data-scroll-item
      className={`theme-border theme-surface-alt overflow-hidden rounded-xl border border-warm-border bg-ivory-surface ${className}`}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className={`w-full ${aspect} object-contain object-center`}
      />
    </div>
  );
}

function ProjectInformation({ project, featured = false }) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        featured ? "" : "theme-border theme-surface-alt"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-display text-headline-md text-orange-deep">
          {project.number}
        </span>
        <span className="theme-muted text-right font-label text-label-sm uppercase tracking-widest text-muted-light">
          {project.category}
        </span>
      </div>
      <h3 className="font-headline text-headline-lg-mobile text-near-black theme-ink transition-colors duration-state-change group-hover:text-orange-deep md:text-headline-lg">
        {project.name}
      </h3>
      <p className="theme-muted font-body text-body-md text-muted-light text-pretty">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="theme-border theme-surface rounded-full border border-warm-border bg-warm-ivory px-3 py-1 font-label text-label-sm text-near-black theme-ink"
          >
            {technology}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-5 pt-1">
        <Button to={`/projects/${project.slug}`} variant="dark">
          View Project
        </Button>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link font-label text-label-lg text-near-black theme-ink transition-colors hover:text-orange-deep"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  if (project.layout === "overlap") {
    return (
      <ScrollAnimation
        as="article"
        stagger={0.14}
        className="group relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
      >
        <ProjectImage
          project={project}
          className="relative lg:col-start-1 lg:col-end-9 lg:row-start-1"
        />
        <div data-scroll-item className="theme-border theme-surface-alt relative z-10 flex flex-col gap-5 rounded-xl border border-warm-border bg-ivory-surface p-7 md:p-9 lg:col-start-8 lg:col-end-13 lg:row-start-1">
          <ProjectInformation project={project} />
        </div>
      </ScrollAnimation>
    );
  }

  if (project.layout === "feature") {
    return (
      <ScrollAnimation
        as="article"
        stagger={0.14}
        className="group flex flex-col gap-8"
      >
        <div data-scroll-item className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="font-display text-headline-md text-orange-deep">
                {project.number}
              </span>
              <span className="theme-muted font-label text-label-sm uppercase tracking-widest text-muted-light">
                {project.category}
              </span>
            </div>
            <h3 className="font-headline text-headline-lg-mobile text-near-black theme-ink transition-colors duration-state-change group-hover:text-orange-deep md:text-headline-lg">
              {project.name}
            </h3>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="theme-muted font-body text-body-md text-muted-light text-pretty">
              {project.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="theme-border theme-surface-alt rounded-full border border-warm-border bg-ivory-surface px-3 py-1 font-label text-label-sm text-near-black theme-ink"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button to={`/projects/${project.slug}`} variant="dark">
                  View Project
                </Button>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link font-label text-label-lg text-near-black theme-ink transition-colors hover:text-orange-deep"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
        <ProjectImage project={project} aspect="aspect-video" />
      </ScrollAnimation>
    );
  }

  const image = (
    <ProjectImage
      project={project}
      aspect={project.layout === "text-first-wide-image" ? "aspect-[4/3]" : undefined}
      className={
        project.layout === "text-first-wide-image"
          ? "lg:col-span-6 lg:col-start-7"
          : project.layout === "image-first"
            ? "lg:col-span-7"
            : "lg:col-span-7"
      }
    />
  );
  const information = (
    <div
      data-scroll-item
      className={
        project.layout === "text-first-wide-image"
          ? "flex flex-col gap-5 lg:col-span-5"
          : "flex flex-col gap-5 lg:col-span-5"
      }
    >
      <ProjectInformation project={project} />
    </div>
  );

  return (
    <ScrollAnimation
      as="article"
      stagger={0.14}
      className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
    >
      {project.layout === "image-first" ? (
        <>
          {image}
          {information}
        </>
      ) : (
        <>
          {information}
          {image}
        </>
      )}
    </ScrollAnimation>
  );
}
