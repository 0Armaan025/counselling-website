"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Bot } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { speak } from "@/lib/speech";
import { streams } from "@/data/streams";

type Category = {
  id: string;
  name: string;
  tagline: string;
  accent: string;
  streamId: string;
};

const CATEGORIES: Category[] = [
  {
    id: "med",
    name: "Medical",
    tagline: "Medicine, dentistry and health sciences",
    accent: "#14424A",
    streamId: "science-pcb",
  },
  {
    id: "non-med",
    name: "Non-Medical",
    tagline: "Engineering, technology and the hard sciences",
    accent: "#B34724",
    streamId: "science-pcm",
  },
  {
    id: "commerce",
    name: "Commerce",
    tagline: "Business, finance and accountancy",
    accent: "#C8552E",
    streamId: "commerce",
  },
  {
    id: "humanities",
    name: "Humanities",
    tagline: "Language, society, psychology and media",
    accent: "#6A1B9A",
    streamId: "arts-humanities",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

export default function Home() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const enterCategory = (cat: Category) => {
    const stream = streams.find((s) => s.id === cat.streamId);
    if (stream) {
      speak(
        `${stream.name}. The available courses are: ${stream.courses
          .map((c) => c.name)
          .join(", ")}.`,
      );
    }
    router.push(`/stream/${cat.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Left slide-down menu */}
      <div className="fixed left-4 top-24 z-40">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Open menu"
          className="btn-ghost flex items-center gap-2 whitespace-nowrap"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider">menu</span>
          <ArrowRight
            size={14}
            strokeWidth={2}
            className={`transition-transform duration-300 ${open ? "rotate-90" : ""}`}
            aria-hidden
          />
        </button>
        {open && (
          <div className="mt-2 card p-4 w-48 shadow-xl animate-slide-down">
            <Link
              href="/chatbot"
              className="flex items-center gap-2 p-3 rounded-2xl border border-slate-300 hover:bg-indigo-100 text-sm font-sans transition-colors"
            >
              <Bot size={14} strokeWidth={2} aria-hidden />
              AI Counsellor
            </Link>
          </div>
        )}
      </div>

      <main className="flex-1 flex flex-col items-center justify-center pt-24 pb-32 px-6">
        <div className="w-full max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="mb-8 text-center"
          >
            <p className="eyebrow mb-4">Choose your path after Class 12</p>
            <h1 className="hero-title mb-6">What would you like to pursue?</h1>
            <p className="hero-sub">
              Explore degrees, compare entrance exams and open the official admission forms of India&#39;s leading colleges.
            </p>
          </motion.div>

          {/* Hero stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 text-center"
          >
            {[streams.length, Object.keys(CATEGORIES).length].map((stat, i) => (
              <div key={i} className="px-4 py-3 rounded-xl border border-slate-200 bg-white shadow-sm">
                <span className="block text-2xl font-bold text-indigo-600 font-sans">{stat}</span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-600">
                  {i === 0 ? "streams" : "paths"}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Stream cards grid */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full max-w-xs sm:max-w-none mb-20"
          >
            {CATEGORIES.map((cat) => {
              const stream = streams.find((s) => s.id === cat.streamId);
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variants={cardVariants}
                  onClick={() => enterCategory(cat)}
                  className="stream-card group relative overflow-hidden"
                  style={{ borderColor: cat.accent + "40" }}
                >
                  <span className="absolute inset-0 bg-indigo-50/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 icon-wrap" style={{ backgroundColor: cat.accent + "1a" }}>
                    <span className="text-indigo-600" style={{ color: cat.accent }}>
                      {cat.id === "med" && <span aria-hidden>🏥</span>}
                      {cat.id === "non-med" && <span aria-hidden>⚙️</span>}
                      {cat.id === "commerce" && <span aria-hidden>📊</span>}
                      {cat.id === "humanities" && <span aria-hidden>🎨</span>}
                    </span>
                  </span>
                  <span className="relative z-10 title">{cat.name}</span>
                  <span className="relative z-10 tagline">{cat.tagline}</span>
                  <span className="relative z-10 cta">
                    Click to explore <ArrowRight size={12} strokeWidth={2} className="inline ml-1 translate-y-0.5" aria-hidden />
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
          <p className="mt-24 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600 text-center">
            Click any path to hear it and explore its degrees and top colleges
          </p>

          {/* Features */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="mt-24 border-t border-slate-200 pt-16"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600 mb-10 text-center sm:text-left sm:mx-0">
              Why GuidePath
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Every stream",
                  desc: "Engineering, medical, commerce, arts, design, law, hospitality and architecture — all in one place.",
                },
                {
                  label: "Accurate fees",
                  desc: "College tuition figures sourced from official websites and admission portals.",
                },
                {
                  label: "Official forms",
                  desc: "Direct links to admission portals — JOSAA, CUET, MCC, CLAT, DU and more.",
                },
                {
                  label: "Voice guidance",
                  desc: "Tap to hear stream and college details read aloud as you explore.",
                },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="accent-pill mb-3">{f.label}</div>
                  <p className="text-sm leading-relaxed text-slate-700">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
