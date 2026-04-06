import React from "react";

export default function Projects() {
  const projects = [
    { name: "Project Alpha", description: "Global collaboration with X partner" },
    { name: "Project Beta", description: "Innovative student-led solution" },
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <div key={p.name} className="border p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{p.name}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}