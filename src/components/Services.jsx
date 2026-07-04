import React from "react";

const services = [
  {
    name: "Airport Transfers",
    desc: "On-time pickup and drop-off, flight tracked so we're always there when you land.",
    icon: "M2.5 19h19M6 19l1.5-9h9L18 19M9 10V6a3 3 0 013-3v0a3 3 0 013 3v4",
  },
  {
    name: "Private Tours",
    desc: "A dedicated vehicle and driver-guide, moving at your pace, not a fixed group schedule.",
    icon: "M9 20l-5.45-2.72A1 1 0 013 16.4V4.7a1 1 0 011.45-.9L9 6m0 14l6-3m-6 3V6m6 11l4.55 2.28A1 1 0 0021 18.3V6.6a1 1 0 00-.55-.9L15 3m0 14V3m0 0L9 6",
  },
  {
    name: "Hotel Transfers",
    desc: "Seamless connections between hotels and destinations, luggage handled, no waiting around.",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
  },
  {
    name: "Day Tours",
    desc: "Half and full-day trips to nearby highlights, planned around what you want to see.",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    name: "Custom Travel Plans",
    desc: "Tell us your dates and interests — we build an itinerary around them, not a template.",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.4-9.4a2 2 0 112.8 2.8L11 17H8v-3l9.6-9.4z",
  },
  {
    name: "Luxury Transport",
    desc: "Premium vehicles for weddings, business travel, or trips where comfort matters most.",
    icon: "M5 17a2 2 0 104 0m6 0a2 2 0 104 0M5 17H3v-4l2-5h11l3 5v4h-2M5 17h9",
  },
];

function Services() {
  return (
    <section id="services" className="bg-blue-50/50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
            Our Services
          </h2>
          <p className="text-slate-600 max-w-md mx-auto mt-3">
            Everything you need to get around Sri Lanka comfortably, from the
            airport to the last stop on your itinerary.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.name}
              className="group rounded-2xl bg-white border border-blue-100 p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white transition group-hover:bg-blue-700">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </span>

              <h3 className="text-lg font-serif font-bold text-blue-950 mt-5 mb-2">
                {s.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;