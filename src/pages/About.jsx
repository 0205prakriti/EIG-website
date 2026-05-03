import React from "react";

export default function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">Who we are</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          About EIG
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-stone-600">
          The Entrepreneurial Innovators Group connects Texas State students with innovative projects and
          international partners, fostering entrepreneurship and sustainable business ecosystems.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-stone-600">
          We embody energy, initiation, and glocality — supporting member-led startups and turning creative
          ideas into real-world applications.
        </p>
      </div>
    </section>
  );
}
