import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/components/profile";
import { ExternalLink } from "@/components/site/chrome";
import { H2, Item, List, P, Rule } from "@/components/site/prose";
import { quiet, underlineOnHover } from "@/components/site/styles";

export type Entry = {
  slug: string;
  crumb: "Work" | "Interests" | "Notes";
  title: string;
  body: ReactNode;
};

/** Notes shown on the home page, in order. `label` is the link text. */
export const featuredNotes = [
  {
    slug: "c12",
    label: "Building C12’s Quantum Software Stack, from HPC to QPU",
  },
  { slug: "opensee", label: "Building a Risk Query Engine for Tier-1 Banks" },
  {
    slug: "thesis",
    label: "From Recursive Query Theory to Production Systems",
  },
  { slug: "reading", label: "Books & Papers Currently on My Desk" },
  {
    slug: "tinkering",
    label: "Building Around Everyday Friction on iOS & Mac",
  },
] as const;

export const allNotes = [
  ...featuredNotes,
  { slug: "systems", label: "Systems & Theory" },
  { slug: "tools", label: "Tools & Technologies" },
] as const;

export function NoteLinks({
  notes,
  children,
  className = "",
}: {
  notes: readonly { slug: string; label: string }[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-start gap-4 ${className}`}>
      {notes.map((note) => (
        <Link
          key={note.slug}
          href={`/${note.slug}`}
          className={underlineOnHover}
        >
          {note.label}
        </Link>
      ))}
      {children}
    </div>
  );
}

export const entries: readonly Entry[] = [
  {
    slug: "c12",
    crumb: "Work",
    title: "Building C12’s Quantum Software Stack, from HPC to QPU",
    body: (
      <>
        <P>
          I’m a Staff Software Engineer and Team Lead at C12 in Paris, leading
          the team building C12&apos;s quantum software stack, from HPC to QPU:
          workflow orchestration, compilation, control, data acquisition, and
          data storage and streaming.
        </P>
        <H2>From Lab Experiments to HPC Deployment</H2>
        <P>
          Moving quantum hardware beyond isolated lab benches means treating
          orchestration, compilation, control, high-throughput acquisition, and
          data streaming as first-class distributed systems problems.
        </P>
        <List>
          <Item>
            Setting technical direction across the stack, from HPC workflow
            orchestration and compilation down to control and data acquisition
            on the QPU.
          </Item>
          <Item>
            Hiring and managing the team, working alongside R&amp;D physicists.
          </Item>
          <Item>
            Architecting HPC–QPU integration so quantum processors plug cleanly
            into HPC centre workflows.
          </Item>
          <Item>
            Building reliable, scalable measurement software engineered for
            production hardware deployment.
          </Item>
        </List>
        <Rule />
        <P>
          <ExternalLink
            href={profile.company}
            className={`inline-flex items-center gap-1 ${quiet}`}
          >
            Explore C12 Quantum Electronics
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-3.5"
            />
          </ExternalLink>
        </P>
      </>
    ),
  },
  {
    slug: "opensee",
    crumb: "Work",
    title: "Building a Risk Query Engine for Tier-1 Banks",
    body: (
      <>
        <P>
          At Opensee (2021–2025), I built a query engine powering risk data
          management and analysis for tier-1 banks and investment firms.
        </P>
        <H2>High-Stakes Analytical Workloads</H2>
        <P>
          Financial risk teams slice massive, rapidly changing datasets under
          tight regulatory and trading deadlines — where query latency,
          correctness, and predictable resource usage directly govern decisions.
        </P>
        <List>
          <Item>
            Engineered query execution and data-management primitives built for
            granular risk analysis at scale.
          </Item>
          <Item>
            Translated database and query-optimization fundamentals into
            production software trusted by tier-1 financial institutions.
          </Item>
          <Item>
            Worked across high-throughput analytical stores, queuing systems,
            and distributed pipelines.
          </Item>
        </List>
      </>
    ),
  },
  {
    slug: "thesis",
    crumb: "Notes",
    title: "From Recursive Query Theory to Production Systems",
    body: (
      <>
        <P>
          My PhD in Computer Science (Université Grenoble Alpes / Inria, 2021) —{" "}
          <em>On Cost Estimation for the Recursive Relational Algebra</em>,
          supervised by Pierre Genevès and Nabil Layaïda — was the starting
          point for everything I have built since.
        </P>
        <H2>The Thread Through the Work</H2>
        <P>
          Reasoning about what recursive queries cost taught me how to think
          clearly about systems under constraints — a lens that carried straight
          into building a risk analytics query engine at Opensee and now leading
          the team building C12&apos;s quantum software stack, from HPC to QPU.
        </P>
        <List>
          <Item>
            Formalized cost estimation models for recursive relational algebra
            expressions.
          </Item>
          <Item>
            Applied query-engine thinking to large-scale financial risk
            analytics for tier-1 institutions.
          </Item>
          <Item>
            Now applying systems discipline to quantum measurement and
            classical–quantum orchestration.
          </Item>
        </List>
      </>
    ),
  },
  {
    slug: "tinkering",
    crumb: "Interests",
    title: "Tinkering — Native iOS & Mac",
    body: (
      <>
        <P>
          Outside work I enjoy building small, private native tools around
          everyday friction — mostly for iPhone and Mac with first-party Apple
          frameworks.
        </P>
        <H2>On My Workbench</H2>
        <List>
          <Item>
            <strong>Recurden (iOS / SwiftUI)</strong> — Decide before the next
            charge. Private subscription renewal assistant with local SwiftData
            and zero bank linking. <em>Pending App Store release.</em>
          </Item>
          <Item>
            <strong>Aftermark (iOS / SwiftUI)</strong> — Memory-first note
            capture built around recall, contextual search, and return
            conditions. <em>In development.</em>
          </Item>
          <Item>
            <strong>Leaf (macOS / SwiftUI &amp; AppKit)</strong> — Read-only
            Markdown layer that stays calmly beside your workspace with live
            reload and CLI support. <em>In development.</em>
          </Item>
        </List>
      </>
    ),
  },
  {
    slug: "reading",
    crumb: "Interests",
    title: "Currently Reading",
    body: (
      <>
        <P>
          A living shelf of systems books, papers, and non-fiction currently on
          my desk.
        </P>
        <H2>On the Nightstand</H2>
        <List>
          <Item>
            <em>The Manager&apos;s Path</em> — Camille Fournier
          </Item>
          <Item>
            <em>Designing Data-Intensive Applications</em> — Martin Kleppmann
          </Item>
          <Item>
            <em>Quantum Computation and Quantum Information</em> — Nielsen &amp;
            Chuang
          </Item>
        </List>
        <H2>Papers &amp; Topics</H2>
        <List>
          <Item>
            HPC–QPU hybrid orchestration architectures and low-latency control
            loops.
          </Item>
          <Item>
            Query optimization, columnar execution, and queuing theory.
          </Item>
          <Item>Qubit calibration and characterization workflows.</Item>
        </List>
      </>
    ),
  },
  {
    slug: "tools",
    crumb: "Interests",
    title: "Tools & Technologies",
    body: (
      <>
        <P>
          The languages, storage engines, and native frameworks I reach for —
          plus the ecosystems I keep exploring closely.
        </P>
        <H2>Languages</H2>
        <List>
          <Item>Rust, Python, Scala, TypeScript, Swift, SQL</Item>
        </List>
        <H2>Data, Queues &amp; Infrastructure</H2>
        <List>
          <Item>
            Postgres, ClickHouse, RabbitMQ, Docker, Datadog, OpenTelemetry
          </Item>
        </List>
        <H2>Interfaces &amp; Native</H2>
        <List>
          <Item>SwiftUI, AppKit, SwiftData, React, Next.js, Tauri</Item>
        </List>
        <H2>Currently Exploring</H2>
        <List>
          <Item>
            Real-time data acquisition pipelines and classical–quantum HPC
            scheduling.
          </Item>
          <Item>
            Local-first storage and fast native desktop/mobile ergonomics.
          </Item>
        </List>
      </>
    ),
  },
  {
    slug: "systems",
    crumb: "Interests",
    title: "Systems & Theory",
    body: (
      <>
        <P>
          I gravitate toward problems where theoretical foundations meet
          unforgiving runtime constraints.
        </P>
        <H2>Core Domains</H2>
        <List>
          <Item>
            Databases and query engines — from recursive query cost estimation
            to high-throughput analytical execution.
          </Item>
          <Item>
            Distributed systems and queuing architectures built for reliability
            under load.
          </Item>
          <Item>
            Quantum computing software — control stacks, real-time data
            acquisition, and HPC–QPU integration.
          </Item>
        </List>
        <H2>Research Background</H2>
        <List>
          <Item>
            PhD in Computer Science, Université Grenoble Alpes / Inria (2021) —{" "}
            <em>On Cost Estimation for the Recursive Relational Algebra</em>,
            supervised by Pierre Genevès and Nabil Layaïda.
          </Item>
        </List>
      </>
    ),
  },
  {
    slug: "notes",
    crumb: "Notes",
    title: "All Notes",
    body: <NoteLinks notes={allNotes} className="pt-2" />,
  },
];

export function getEntry(slug: string) {
  return entries.find((entry) => entry.slug === slug);
}
