import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { home } from "../data";

export default function Home() {
  return (
    <section className="relative overflow-hidden">
      {/* background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,#c7d2fe_0%,transparent_60%)]" />
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          // FIX: typography responsive
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          {home.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-gray-600 max-w-2xl mx-auto text-base sm:text-lg"
        >
          {home.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-black text-white px-4 py-2 hover:opacity-90"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a
            href="https://github.com/1729-Vivek"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-gray-100"
          >
            <Github size={18} /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/vivek2917"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-gray-100"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
