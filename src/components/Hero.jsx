import React from "react";

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-400 to-purple-600 text-white py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">Entrepreneurial Innovators Group</h1>
      <p className="text-xl mb-6">
        Energy. Initiation. Glocality. Connecting TXSTATE students with global innovation.
      </p>
      <a href="#join" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
        Join Us
      </a>
    </section>
  );
}