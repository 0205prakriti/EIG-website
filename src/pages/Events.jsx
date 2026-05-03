import React from "react";

export default function Events() {
  const events = [
    {
      title: "Founder Spotlight",
      detail: "A monthly session where entrepreneurs share practical startup lessons.",
    },
    {
      title: "Innovation Sprint",
      detail: "A collaborative challenge focused on rapid prototyping and validation.",
    },
    {
      title: "Global Partner Dialogue",
      detail: "Cross-border conversations with innovation partners and student teams.",
    },
  ];

  return (
    <section id="events" className="bg-stone-100/80 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Calendar</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Events
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Programs that connect students, mentors, and partners to turn ideas into meaningful initiatives.
          </p>
        </div>
        <ul className="mt-14 space-y-4">
          {events.map((event) => (
            <li key={event.title}>
              <article className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm ring-1 ring-black/[0.03] transition hover:border-stone-300 hover:shadow-md sm:gap-6 sm:p-8">
                <div className="hidden shrink-0 sm:flex sm:h-14 sm:w-14 sm:items-center sm:justify-center">
                  <div className="rounded-xl bg-brand p-3 text-white shadow-sm">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{event.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-600">{event.detail}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
