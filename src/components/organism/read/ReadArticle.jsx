import Text from "@/components/atoms/Text";
import { extractHeadings } from "@/lib/markdown";
import ReadIntro from "./molecules/ReadIntro";
import TableOfContents from "./molecules/TableOfContents";
import MarkdownProse from "./molecules/MarkdownProse";
import ArticleNav from "./molecules/ArticleNav";

export default function ReadArticle({
  category,
  title,
  description,
  meta,
  links = [],
  coverImage,
  markdown = "",
  technologies = [],
  backHref = "/projects",
  backLabel = "Back to index",
  nextItem,
}) {
  const headings = extractHeadings(markdown);
  const hasToc = headings.length > 0;
  const cleanTech = Array.isArray(technologies)
    ? technologies.filter(Boolean)
    : [];

  return (
    <div className="bg-light-surface text-light-on-surface">
      <ReadIntro
        category={category}
        title={title}
        description={description}
        meta={meta}
        links={links}
        backHref={backHref}
        backLabel={backLabel}
        centered={!hasToc}
      />

      <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
        <div className="w-full max-w-reading-max mx-auto">
          <div
            className={[
              "pt-xl pb-section md:pt-section md:pb-section",
              hasToc
                ? "grid grid-cols-1 md:grid-cols-[180px_1fr] gap-xl items-start"
                : "flex flex-col",
            ].join(" ")}
          >
            {hasToc && <TableOfContents headings={headings} />}

            <article
              className={[
                "flex flex-col gap-xl min-w-0 w-full max-w-2xl",
                !hasToc ? "mx-auto" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {coverImage?.src && (
                <figure className="flex flex-col gap-sm">
                  <div className="w-full bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImage.src}
                      alt={coverImage.alt || title}
                      className="block w-full h-auto"
                    />
                  </div>
                  {coverImage.caption && (
                    <Text
                      as="figcaption"
                      variant="body-sm"
                      tone="light-muted"
                    >
                      {coverImage.caption}
                    </Text>
                  )}
                </figure>
              )}

              <MarkdownProse markdown={markdown} />

              {cleanTech.length > 0 && (
                <section
                  aria-label="Technologies"
                  className="pt-lg border-t border-light-outline-variant flex flex-col gap-xs"
                >
                  <Text as="h2" variant="headline-sm" tone="light">
                    Stack
                  </Text>
                  <Text as="p" variant="body-md" tone="light-muted">
                    {cleanTech.join(", ")}
                  </Text>
                </section>
              )}

              <ArticleNav
                backHref={backHref}
                backLabel={backLabel}
                nextItem={nextItem}
              />
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
