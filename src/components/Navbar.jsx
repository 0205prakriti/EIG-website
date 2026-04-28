import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <a href="#home" className="text-xl font-bold tracking-wide text-blue-700">
        EIG TXSTATE
      </a>
      <ul className="flex space-x-6 font-medium">
        {[
          "Home",
          "About",
          "Projects",
          "Startups",
          "Events",
          "Join",
          "Contact",
        ].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="hover:text-blue-600">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
