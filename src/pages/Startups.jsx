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
    <section id="startups" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Startups</h2>
        <p className="text-center text-lg mb-10">
          EIG supports member-led ventures from concept to execution through
          collaboration, accountability, and practical experimentation.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {startups.map((startup) => (
            <div key={startup.name} className="bg-white border rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-xl mb-3">{startup.name}</h3>
              <p>{startup.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
