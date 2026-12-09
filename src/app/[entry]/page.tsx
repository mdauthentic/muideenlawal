import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailHeader } from "@/components/site/detail-header";
import { EscapeToHome } from "@/components/site/client";
import { Prose } from "@/components/site/prose";
import { entries, getEntry } from "@/content/entries";

type Props = { params: Promise<{ entry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((entry) => ({ entry: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getEntry((await params).entry);
  return entry ? { title: entry.title } : {};
}

export default async function EntryPage({ params }: Props) {
  const entry = getEntry((await params).entry);
  if (!entry) notFound();

  return (
    <article className="flex flex-col gap-6">
      <EscapeToHome />
      <DetailHeader crumb={entry.crumb} title={entry.title} />
      <Prose>{entry.body}</Prose>
    </article>
  );
}
