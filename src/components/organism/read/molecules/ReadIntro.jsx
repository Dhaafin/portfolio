import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

export default function ReadIntro({
  category,
  title,
  description,
  meta,
  links = [],
  backHref,
  backLabel = "Back",
  centered = false,
}) {
  return (
    <div className="bg-dark-surface text-dark-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <section
          id="top"
          aria-labelledby="read-article-heading"
          className={[
            "pt-xl pb-section md:pt-section md:pb-section flex flex-col gap-md w-full max-w-2xl",
            centered ? "mx-auto" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {(backHref || category) && (
            <div className="flex flex-wrap items-baseline gap-sm">
              {backHref && (
                <Button
                  href={backHref}
                  variant="tertiary"
                  tone="dark"
                  size="sm"
                  className="gap-xs"
                >
                  <span aria-hidden="true">←</span>
                  <span>{backLabel}</span>
                </Button>
              )}
              {backHref && category && (
                <Text
                  as="span"
                  variant="body-sm"
                  tone="dark-muted"
                  aria-hidden="true"
                >
                  ·
                </Text>
              )}
              {category && (
                <Text as="span" variant="body-sm" tone="dark-muted">
                  {category}
                </Text>
              )}
            </div>
          )}

          <Text
            as="h1"
            id="read-article-heading"
            variant="display"
            tone="dark"
          >
            {title}
          </Text>

          {description && (
            <Text as="p" variant="body-lg" tone="dark-muted">
              {description}
            </Text>
          )}

          {meta && (
            <Text
              as="p"
              variant="body-sm"
              tone="dark-muted"
              tabular
              className="pt-xs"
            >
              {meta}
            </Text>
          )}

          {links.length > 0 && (
            <div className="flex flex-wrap items-baseline gap-lg pt-xs">
              {links.map((link) => (
                <Button
                  key={link.href}
                  href={link.href}
                  external
                  variant="link-muted"
                  tone="dark"
                  className="font-label text-body-sm"
                >
                  {link.label}
                </Button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
