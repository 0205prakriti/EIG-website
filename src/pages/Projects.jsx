import React from "react";

export default function Projects() {
  const projects = [
    {
      name: "Project Alpha",
      description: "Global collaboration with industry and academic partners on applied innovation.",
      tag: "Collaboration",
    },
    {
      name: "Project Beta",
      description: "Student-led solution design — from discovery to prototype with mentor guidance.",
      tag: "Student-led",
    },
  ];

  return (
    <section id="projects" className="border-y border-stone-200 bg-surface px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">What we build</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Hands-on initiatives that pair curiosity with execution — and expand what is possible on campus.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.name}
              className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm ring-1 ring-black/[0.03] transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
            >
              <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                {p.tag}
              </span>
              <h3 className="mt-4 text-xl font-bold text-stone-900">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
