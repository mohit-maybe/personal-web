import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  BookOpen,
  ScrollText,
  Layers,
  Compass,
  Languages,
  Route,
} from "lucide-react";

export const Route = createFileRoute("/projects/virsa-punjab")({
  head: () => ({
    meta: [
      { title: "Virsa Punjab — Mohitpreet Singh" },
      {
        name: "description",
        content:
          "Virsa Punjab case study — an interactive digital chronicle combining a map centred on Nankana Sahib, Japji Sahib, and four story-led explorations of Panjabi heritage.",
      },
    ],
  }),
  component: VirsaPunjabPage,
});

const experiences = [
  {
    n: "01",
    icon: MapPin,
    title: "A place to begin",
    desc: "An interactive map centred on Nankana Sahib gives the experience a geographic point of entry and anchors the story in place.",
  },
  {
    n: "02",
    icon: BookOpen,
    title: "Words with meaning",
    desc: "Japji Sahib is presented in Gurmukhi alongside English transliteration, keeping the original script visible while making the text easier to follow for more readers.",
  },
  {
    n: "03",
    icon: ScrollText,
    title: "Stories to explore",
    desc: "Four story-led entry points invite visitors to explore Panjabi history and culture through a guided, scroll-driven narrative.",
  },
];

const principles = [
  {
    icon: Compass,
    title: "Place as an anchor",
    desc: "The map is not just decoration: it gives visitors a spatial starting point for exploring heritage and memory.",
  },
  {
    icon: Languages,
    title: "Respect the script",
    desc: "Gurmukhi remains central to the presentation, with English transliteration provided as a companion rather than a replacement.",
  },
  {
    icon: Layers,
    title: "Story over a static archive",
    desc: "The scroll-led structure turns the visit into a sequence of curated entry points instead of a flat collection of links.",
  },
];

function VirsaPunjabPage() {
  return (
    <PageTransition>
      <header className="border-b-2 border-bone/30 pb-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mono text-xs uppercase tracking-[0.3em] text-blood"
        >
          ※ Project Showcase · Digital Heritage & Storytelling
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="display mt-4 text-[clamp(2.7rem,10vw,10rem)] text-bone"
        >
          VIRSA <span className="text-acid">PUNJAB</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mono mt-4 max-w-2xl text-sm leading-relaxed text-bone/70"
        >
          A digital chronicle of Panjab — bringing place, sacred text, history,
          and cultural memory into one interactive experience.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 inline-flex max-w-3xl items-center gap-4 brutal-border bg-ink px-6 py-4"
        >
          <MapPin className="h-5 w-5 shrink-0 text-blood" />
          <span className="mono text-sm text-bone/90">
            The experience begins at <span className="text-acid">Nankana Sahib</span>,
            then moves between geography, Gurbani, and story-led explorations
            of Panjabi heritage.
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="https://punjabofficial.base44.app"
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
            <TargetIcon />
            <p className="mono text-xs uppercase tracking-widest text-blood">// The Challenge</p>
          </div>
          <h2 className="display mt-6 text-4xl text-bone md:text-5xl">
            Heritage beyond <span className="text-blood">fragments</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-bone/70">
            A digital heritage experience can easily become a list of facts,
            dates, and links. Virsa Punjab takes a more experiential approach:
            it brings geography, sacred text, and cultural storytelling into a
            single journey visitors can move through.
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
            A living <span className="text-acid">chronicle</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-bone/70">
            The interface combines an interactive map, a Gurmukhi-first
            presentation of Japji Sahib with English transliteration, and four
            narrative entry points. Scroll-driven storytelling connects those
            elements into one continuous visit.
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
          <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Inside the Experience</p>
          <h2 className="display mt-4 text-5xl text-bone md:text-7xl">
            Three ways <span className="text-acid">in</span>
          </h2>
          <p className="mono mt-4 max-w-2xl text-sm leading-relaxed text-bone/60">
            The published experience brings together these distinct content layers.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {experiences.map((item, i) => (
            <motion.div
              key={item.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="brutal-border bg-ink p-6"
            >
              <div className="flex items-center justify-between border-b border-bone/15 pb-4">
                <span className="display text-3xl text-acid">{item.n}</span>
                <item.icon className="h-5 w-5 text-blood" />
              </div>
              <h3 className="display mt-6 text-3xl text-bone">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/65">{item.desc}</p>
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
          <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Design Principles</p>
          <h2 className="display mt-4 text-5xl text-bone md:text-7xl">
            Memory, mapped <span className="text-acid">& told</span>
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

      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Experience Architecture</p>
          <h2 className="display mt-4 text-5xl text-bone md:text-7xl">
            From place <span className="text-acid">to story</span>
          </h2>
        </motion.div>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            { n: "01", label: "Map", detail: "Interactive geography centred on Nankana Sahib" },
            { n: "02", label: "Text", detail: "Japji Sahib in Gurmukhi with English transliteration" },
            { n: "03", label: "Stories", detail: "Four guided entry points into Panjabi heritage" },
            { n: "04", label: "Scroll", detail: "A narrative flow connecting the experience" },
          ].map((item, i) => (
            <motion.div
              key={item.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="brutal-border bg-ink p-5"
            >
              <span className="display text-3xl text-acid">{item.n}</span>
              <h3 className="display mt-4 text-2xl text-bone">{item.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-bone/60">{item.detail}</p>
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
              Virsa Punjab is published as a Base44 experience. The interactive
              map uses the Leaflet and Esri mapping approach described for the
              project, while the content layer pairs Gurmukhi text with English
              transliteration and scroll-led storytelling.
            </p>
            <p>
              This case study documents the experience and its visible
              structure. It does not claim visitor totals, engagement lifts,
              historical completeness, or educational impact without verified
              measurement.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Base44", "Leaflet", "Esri Maps", "Gurmukhi", "Interactive storytelling"].map((tag) => (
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
            <p className="mono text-xs uppercase tracking-[0.3em] text-blood">※ Virsa Punjab · 2026</p>
            <p className="display mt-3 text-3xl text-bone md:text-4xl">
              A heritage worth <span className="text-acid">exploring.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://punjabofficial.base44.app"
              target="_blank"
              rel="noreferrer"
              className="brutal-shadow inline-flex items-center gap-3 bg-acid px-6 py-4 text-void transition-transform hover:-translate-x-1 hover:-translate-y-1"
            >
              <span className="heading text-sm">Launch Virsa Punjab</span>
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

function TargetIcon() {
  return <MapPin className="h-5 w-5 text-blood" />;
}
