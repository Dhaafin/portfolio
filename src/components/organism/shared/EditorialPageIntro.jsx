export default function EditorialPageIntro({ title, description, meta }) {
  return (
    <div className="bg-dark-surface text-dark-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <section
          id="top"
          aria-labelledby="page-intro-heading"
          className="pt-xl pb-section md:pt-section md:pb-section flex flex-col gap-md max-w-prose"
        >
          <h1
            id="page-intro-heading"
            className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance"
          >
            {title}
          </h1>

          {description && (
            <p className="font-body text-body-lg text-dark-muted text-pretty">
              {description}
            </p>
          )}

          {meta && (
            <p className="font-body text-body-sm text-dark-muted tabular-nums pt-xs">
              {meta}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
