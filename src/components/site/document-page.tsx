import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DetailHeader } from "./detail-header";
import { H2, Item, List, P, Prose } from "./prose";
import { dim, quiet, underlineOnHover } from "./styles";

export function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** App privacy/support pages, laid out like the site's other inner pages. */
export function DocumentPage({
  app,
  title,
  intro,
  contents,
  related,
  children,
}: {
  app: string;
  title: string;
  intro: ReactNode;
  contents: readonly string[];
  related?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <main className="flex flex-col gap-6">
      <DetailHeader crumb={app} title={title} />
      <Prose className="wrap-anywhere">
        <p className={`mb-4 ${dim}`}>{intro}</p>
        {related && (
          <p className="mb-4">
            <Link
              href={related.href}
              className={`inline-flex items-center gap-1 ${quiet}`}
            >
              {related.label}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
            </Link>
          </p>
        )}
        <nav aria-label="On this page" className="mt-8">
          <h2 className={`mb-3 text-xs ${dim}`}>On this page</h2>
          <ol className="flex flex-col items-start gap-2 text-xs">
            {contents.map((item) => (
              <li key={item}>
                <a href={`#${sectionId(item)}`} className={underlineOnHover}>
                  {item}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {children}
      </Prose>
    </main>
  );
}

export function DocumentSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={sectionId(title)}
      className="scroll-mt-8 [&_a]:underline [&_a]:decoration-current/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-current [&_p]:mb-4 [&_p]:opacity-85"
    >
      <H2 id={sectionId(title)}>{title}</H2>
      {children}
    </section>
  );
}

export function PolicySections({
  sections,
}: {
  sections: readonly {
    title: string;
    body: readonly string[];
    items?: readonly string[];
  }[];
}) {
  return sections.map((section) => (
    <DocumentSection key={section.title} title={section.title}>
      {section.body.map((paragraph) => (
        <P key={paragraph}>{paragraph}</P>
      ))}
      {section.items && (
        <List>
          {section.items.map((item) => (
            <Item key={item}>{item}</Item>
          ))}
        </List>
      )}
    </DocumentSection>
  ));
}
