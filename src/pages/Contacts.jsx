import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border p-3 rounded"/>
        <input type="email" placeholder="Your Email" className="border p-3 rounded"/>
        <textarea placeholder="Message" className="border p-3 rounded h-32"></textarea>
        <button type="submit" className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700">Send</button>
      </form>
    </section>
  );
}