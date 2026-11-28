import Text from "@/components/atoms/Text";

export default function PageIntro({ title, description, meta }) {
  return (
    <div className="bg-dark-surface text-dark-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <section
          id="top"
          aria-labelledby="page-intro-heading"
          className="pt-xl pb-section md:pt-section md:pb-section flex flex-col gap-md max-w-prose"
        >
          <Text as="h1" id="page-intro-heading" variant="display" tone="dark">
            {title}
          </Text>

          {description && (
            <Text as="p" variant="body-lg" tone="dark-muted">
              {description}
            </Text>
          )}

          {meta && (
            <Text as="p" variant="body-sm" tone="dark-muted" tabular className="pt-xs">
              {meta}
            </Text>
          )}
        </section>
      </div>
    </div>
  );
}
