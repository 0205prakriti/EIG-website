import React from "react";

export default function Startups() {
  const startups = [
    {
      name: "Campus Venture Lab",
      focus: "Helping student founders test ideas quickly with mentor support.",
    },
    {
      name: "Glocal Commerce Studio",
      focus: "Exploring student-built solutions for local and global markets.",
    },
    {
      name: "Impact Builders Circle",
      focus: "Developing projects that create measurable community outcomes.",
    },
  ];

  return (
    <section id="startups" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Ventures</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Startups
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Member-led ventures from concept to execution — through collaboration, accountability, and
            practical experimentation.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {startups.map((startup, i) => (
            <article
              key={startup.name}
              className="relative flex flex-col rounded-2xl border border-stone-200 bg-white p-7 shadow-sm ring-1 ring-black/[0.03] transition hover:border-brand/25 hover:shadow-md"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-lg font-bold text-stone-900">{startup.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{startup.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
