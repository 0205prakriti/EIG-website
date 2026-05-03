import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Reach out</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Contact us
          </h2>
          <p className="mt-4 text-stone-600">
            Questions about membership, partnerships, or events — send a note and we will get back to you.
          </p>
        </div>
        <form
          className="mt-12 space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm ring-1 ring-black/[0.03] sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none ring-brand/0 transition placeholder:text-stone-400 focus:border-brand/40 focus:bg-white focus:ring-4 focus:ring-brand/15"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-brand/40 focus:bg-white focus:ring-4 focus:ring-brand/15"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-stone-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="How can we help?"
              className="w-full resize-y rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-brand/40 focus:bg-white focus:ring-4 focus:ring-brand/15"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-brand py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-muted focus:outline-none focus:ring-4 focus:ring-brand/30"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
