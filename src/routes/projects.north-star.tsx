import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import {
  ArrowRight,
  ExternalLink,
  Target,
  Compass,
  Brain,
  Route,
  CalendarCheck,
  Layers,
  Sparkles,
  Map,
} from "lucide-react";

export const Route = createFileRoute("/projects/north-star")({
  head: () => ({
    meta: [
      { title: "North Star — Mohitpreet Singh" },
      {
        name: "description",
        content:
          "North Star case study — a student guidance experience connecting self-discovery, personalized career exploration, and consultation booking.",
      },
    ],
  }),
  component: NorthStarPage,
});

const stages = [
  {
    n: "01",
    icon: Brain,
    title: "Understand yourself",
    desc: "The journey begins with a self-discovery assessment focused on how a student thinks, learns, and makes decisions.",
  },
  {
    n: "02",
    icon: Map,
    title: "Explore your direction",
    desc: "Assessment insights lead into a guided path-mapping experience, helping students explore education and career directions with more context.",
  },
  {
    n: "03",
    icon: CalendarCheck,
    title: "Take the next step",
    desc: "A consultation-booking flow gives students a clear next action when they want help moving from exploration to a decision.",
  },
];

const principles = [
  {
    icon: Compass,
    title: "Direction before destination",
    desc: "The experience starts with self-understanding rather than asking students to choose a job title immediately.",
  },
  {
    icon: Layers,
    title: "One connected journey",
    desc: "Assessment, exploration, and consultation are presented as connected steps instead of disconnected resources.",
  },
  {
    icon: Sparkles,
    title: "Guidance that feels approachable",
    desc: "The product frames career planning as an understandable process, not a one-time high-pressure decision.",
  },
];

function NorthStarPage() {
  return (
    <PageTransition>
      <header className="border-b-2 border-bone/30 pb-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mono text-xs uppercase tracking-[0.3em] text-blood"
        >
          ※ Project Showcase · Education & Career Discovery
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="display mt-4 text-[clamp(3rem,12vw,11rem)] text-bone"
        >
          NORTH <span className="text-acid">STAR</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mono mt-4 max-w-2xl text-sm leading-relaxed text-bone/70"
        >
          Your Future, Mapped. A student guidance experience that connects
          self-discovery with education and career exploration — then helps
          students identify a practical next step.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 inline-flex max-w-3xl items-center gap-4 brutal-border bg-ink px-6 py-4"
        >
          <Target className="h-5 w-5 shrink-0 text-blood" />
          <span className="mono text-sm text-bone/90">
            The central product idea: <span className="text-acid">start with the student</span>,
            understand how they approach the world, and use that insight to
            make career exploration more intentional.
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="https://northstarofficial.lovable.app/"
            target="_blank"
            rel="noreferrer"
            className="brutal-shadow group inline-flex items-center gap-3 bg-acid px-6 py-4 text-void transition-transform hover:-translate-x-1 hover:-translate-y-1"
          >
            <span className="heading text-sm">View Live Project</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            to="/work"
            className="brutal-border inline-flex items-center gap-3 px-6 py-4 text-bone transition-colors hover:bg-bone hover:text-void"
          >
            <span className="heading text-sm">Back to Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </header>

      <section className="mt-20 grid gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="brutal-border bg-ink p-6"
        >
          <div className="flex items-center gap-3 border-b border-bone/15 pb-4">
            <Target className="h-5 w-5 text-blood" />
            <p className="mono text-xs uppercase tracking-widest text-blood">// The Challenge</p>
          </div>
          <h2 className="display mt-6 text-4xl text-bone md:text-5xl">
            Too many <span className="text-blood">directions</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-bone/70">
            Students are often expected to make education and career choices
            before they have had a structured chance to understand their own
            interests, learning preferences, and decision-making patterns.
            North Star addresses that gap with a guided starting point.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="brutal-border bg-ink p-6"
        >
          <div className="flex items-center gap-3 border-b border-bone/15 pb-4">
            <Compass className="h-5 w-5 text-acid" />
            <p className="mono text-xs uppercase tracking-widest text-acid">// The Approach</p>
          </div>
          <h2 className="display mt-6 text-4xl text-bone md:text-5xl">
            A clearer <span className="text-acid">route</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-bone/70">
            Instead of beginning with a catalogue of careers, the product
            begins with a self-discovery assessment. It then connects those
            insights to guided path mapping and a consultation option, giving
            the student a sequence to follow.
          </p>
        </motion.div>
      </section>

      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ The Student Journey</p>
          <h2 className="display mt-4 text-5xl text-bone md:text-7xl">
            From insight <span className="text-acid">to action</span>
          </h2>
          <p className="mono mt-4 max-w-2xl text-sm leading-relaxed text-bone/60">
            Three connected stages describe the core flow presented by the live experience.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="brutal-border bg-ink p-6"
            >
              <div className="flex items-center justify-between border-b border-bone/15 pb-4">
                <span className="display text-3xl text-acid">{stage.n}</span>
                <stage.icon className="h-5 w-5 text-blood" />
              </div>
              <h3 className="display mt-6 text-3xl text-bone">{stage.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/65">{stage.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Product Principles</p>
          <h2 className="display mt-4 text-5xl text-bone md:text-7xl">
            Designed around <span className="text-acid">the student</span>
          </h2>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="brutal-border bg-ink p-6"
            >
              <item.icon className="h-5 w-5 text-acid" />
              <h3 className="display mt-5 text-2xl text-bone">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/65">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-24 border-y border-bone/20 py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-start">
          <div>
            <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Build Notes</p>
            <h2 className="display mt-4 text-5xl text-bone md:text-6xl">
              The <span className="text-acid">build</span>
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-bone/70">
            <p>
              North Star is published as a Lovable-built web experience. The
              case study focuses on the product flow that is visible in the
              experience: assessment, guided path mapping, and consultation
              booking.
            </p>
            <p>
              No placement rates, assessment accuracy claims, user counts, or
              career outcomes are presented here because verified outcome data
              was not available. The work is described through its shipped
              experience rather than invented performance metrics.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Lovable", "Student discovery", "Career exploration", "Consultation flow"].map((tag) => (
                <span key={tag} className="mono border border-bone/20 px-3 py-2 text-[10px] uppercase tracking-widest text-bone/60">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t-2 border-bone/30 pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ North Star · 2026</p>
            <p className="display mt-3 text-3xl text-bone md:text-4xl">
              Your Future, <span className="text-acid">Mapped.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://northstarofficial.lovable.app/"
              target="_blank"
              rel="noreferrer"
              className="brutal-shadow inline-flex items-center gap-3 bg-acid px-6 py-4 text-void transition-transform hover:-translate-x-1 hover:-translate-y-1"
            >
              <span className="heading text-sm">Launch North Star</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              to="/work"
              className="brutal-border inline-flex items-center gap-3 px-6 py-4 text-bone transition-colors hover:bg-bone hover:text-void"
            >
              <span className="heading text-sm">All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
