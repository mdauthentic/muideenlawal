import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code,
  Database,
  Leaf,
  Network,
  type LucideIcon,
} from "lucide-react";
import { profile } from "@/components/profile";
import { ExternalLink } from "@/components/site/chrome";
import { dim, pill, quiet } from "@/components/site/styles";
import { featuredNotes, NoteLinks } from "@/content/entries";

type Row = {
  href: string;
  title: string;
  sub: string;
  icon: ReactNode;
  /** Icon tile colours on hover/focus. Full class names so Tailwind can see them. */
  hover: string;
};

const interests: Row[] = [
  {
    href: "/tools",
    title: "Tools & Tech",
    sub: "Rust, Python, Scala, Swift, SQL.",
    icon: (
      <RowIcon icon={Code} />
    ),
    hover:
      "group-hover:bg-white group-hover:text-neutral-950 group-focus-visible:bg-white group-focus-visible:text-neutral-950",
  },
  {
    href: "/reading",
    title: "Reading",
    sub: "Books & papers on my desk.",
    icon: (
      <RowIcon icon={BookOpen} />
    ),
    hover:
      "group-hover:bg-orange-200 group-hover:text-orange-950 group-focus-visible:bg-orange-200 group-focus-visible:text-orange-950",
  },
  {
    href: "/systems",
    title: "Systems & Theory",
    sub: "Databases, queues & quantum.",
    icon: (
      <RowIcon icon={Network} />
    ),
    hover:
      "group-hover:bg-blue-200 group-hover:text-blue-950 group-focus-visible:bg-blue-200 group-focus-visible:text-blue-950",
  },
  {
    href: "/tinkering",
    title: "Tinkering",
    sub: "Small native apps for iOS & Mac.",
    icon: (
      <RowIcon icon={Leaf} />
    ),
    hover:
      "group-hover:bg-lime-200 group-hover:text-green-950 group-focus-visible:bg-lime-200 group-focus-visible:text-green-950",
  },
];

const work: Row[] = [
  {
    href: "/c12",
    title: "Quantum Software Stack",
    sub: "HPC to QPU: orchestration, control & DAQ.",
    icon: (
      <span className="font-mono text-xs font-semibold tracking-tight">C12</span>
    ),
    hover:
      // C12 brand gold
      "group-hover:bg-[#b1953f] group-hover:text-neutral-950 group-focus-visible:bg-[#b1953f] group-focus-visible:text-neutral-950",
  },
  {
    href: "/opensee",
    title: "Risk Query Engine",
    sub: "Risk data & analytics for tier-1 banks.",
    icon: (
      <RowIcon icon={Database} />
    ),
    hover:
      // Opensee brand blue
      "group-hover:bg-[#0047ff] group-hover:text-white group-focus-visible:bg-[#0047ff] group-focus-visible:text-white",
  },
  {
    href: "/thesis",
    title: "Recursive Query Cost",
    sub: "PhD research at Inria / UGA.",
    icon: <span className="font-serif text-base italic">μR</span>,
    hover:
      "group-hover:bg-stone-200 group-hover:text-stone-900 group-focus-visible:bg-stone-200 group-focus-visible:text-stone-900",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col gap-14 sm:gap-18">
      <div className="flex max-w-150 flex-col gap-4">
        <p>
          Hey, I’m Muideen — a software engineer in Paris who enjoys building
          close to hard systems, from quantum control stacks, data acquisition
          engines, and HPC–QPU integration to high-throughput query engines.
        </p>
        <p>
          At C12, I’m a Staff Software Engineer and Team Lead, leading the team
          building our quantum software stack from HPC to QPU: workflow
          orchestration, compilation, control, data acquisition, and data
          storage and streaming. Before that, I
          built a query engine at Opensee powering risk data management and
          analytics for tier-1 banks and investment firms, following a PhD in
          Computer Science. Outside work, I make quiet native apps for iPhone
          and Mac.
        </p>
        <p>
          Find me on{" "}
          <ExternalLink href={profile.github} className={quiet}>
            GitHub
          </ExternalLink>
          ,{" "}
          <ExternalLink href={profile.linkedin} className={quiet}>
            LinkedIn
          </ExternalLink>
          , or see what we’re building at{" "}
          <ExternalLink href={profile.company} className={quiet}>
            C12
          </ExternalLink>
          .
        </p>
      </div>

      <div className="grid items-start gap-14 md:grid-cols-2">
        <Section id="interests" title="Interests">
          <Rows rows={interests} />
        </Section>
        <Section id="work" title="Work">
          <Rows rows={work} />
        </Section>
      </div>

      <Section id="notes" title="Notes">
        <NoteLinks notes={featuredNotes}>
          <Link href="/notes" className={`mt-1 ${quiet} ${pill}`}>
            See All Notes
          </Link>
        </NoteLinks>
      </Section>

      <Section id="experience" title="Relevant Experience">
        <div className="flex flex-col gap-4 text-xs">
          {profile.experience.map((job) => (
            <div
              key={job.detail}
              title={job.detail}
              className="flex items-baseline gap-2.5 whitespace-nowrap"
            >
              <span className="font-medium">{job.org}</span>
              <span className={`min-w-0 truncate ${dim}`}>{job.role}</span>
              <span
                aria-hidden="true"
                className="min-w-4 flex-1 border-b border-dotted border-stone-700 light:border-stone-300"
              />
              <span className={`tabular-nums ${dim}`}>{job.years}</span>
            </div>
          ))}
          <ExternalLink
            href={profile.linkedin}
            className={`mt-1 self-start ${quiet} ${pill}`}
          >
            See More on LinkedIn
          </ExternalLink>
        </div>
      </Section>
    </main>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-h`} className="flex flex-col gap-6">
      <h2 id={`${id}-h`} className="font-medium">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <div className="flex flex-col gap-5">
      {rows.map((row) => (
        <Link key={row.href} href={row.href} className="group flex items-center gap-4">
          <span
            aria-hidden="true"
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl border border-stone-700/70 text-stone-200 transition-colors duration-500 group-hover:border-transparent group-focus-visible:border-transparent light:border-stone-300/75 light:text-stone-800 ${row.hover}`}
          >
            {row.icon}
          </span>
          <span>
            <span className="mb-1.5 flex items-center gap-1 leading-none font-medium">
              {row.title}
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 opacity-50" />
            </span>
            <span className={`block text-xs leading-snug ${dim}`}>{row.sub}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

function RowIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />;
}
