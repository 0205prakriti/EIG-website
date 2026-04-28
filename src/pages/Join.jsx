import React from "react";

export default function Join() {
  return (
    <section id="join" className="py-20 px-6 bg-blue-700 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Join EIG</h2>
        <p className="text-lg mb-8">
          Become part of a student community that builds ventures, leads events,
          and creates impact through innovation.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Apply to Join
          </a>
          <a
            href="#projects"
            className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600"
          >
            Explore Initiatives
          </a>
        </div>
      </div>
    </section>
  );
}
