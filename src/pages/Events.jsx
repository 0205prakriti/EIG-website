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
    <section id="events" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Events</h2>
      <p className="text-center text-lg mb-10">
        Our events connect students, mentors, and partners to turn ideas into
        meaningful initiatives.
      </p>
      <div className="space-y-4">
        {events.map((event) => (
          <article key={event.title} className="border rounded-lg p-5 shadow-sm">
            <h3 className="font-semibold text-xl mb-2">{event.title}</h3>
            <p>{event.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
