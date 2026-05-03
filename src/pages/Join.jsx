import React from "react";

export default function Join() {
  return (
    <section id="join" className="relative overflow-hidden bg-brand px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24">
      <div
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/4 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Get involved</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Join EIG</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          Become part of a student community that builds ventures, leads events, and creates impact through
          innovation.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-bold text-stone-900 shadow-lg transition hover:bg-accent-hover"
          >
            Apply to join
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/10 px-8 py-3.5 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/20"
          >
            Explore initiatives
          </a>
        </div>
      </div>
    </section>
  );
}
