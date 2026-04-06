import React from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <img src={logo} alt="EIG Logo" className="h-12" />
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
