import React from "react";

const packages = [
  {
    name: "Beach Tour",
    days: "2 Days",
    price: "$120",
    per: "per person",
    features: ["Private AC vehicle", "Hotel pickup & drop-off", "1 night stay", "Coastal sightseeing"],
    popular: false,
  },
  {
    name: "Cultural Tour",
    days: "3 Days",
    price: "$180",
    per: "per person",
    features: ["Private AC vehicle", "English-speaking driver-guide", "2 nights stay", "Sigiriya & Kandy visits", "Entrance fees included"],
    popular: true,
  },
  {
    name: "Hill Country Tour",
    days: "4 Days",
    price: "$240",
    per: "per person",
    features: ["Private AC vehicle", "Hotel pickup & drop-off", "3 nights stay", "Ella & Nuwara Eliya", "Tea estate visit"],
    popular: false,
  },
];

function Packages() {
  return (
    <section id="packages" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3">
            Choose Your Trip
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
            Tour Packages
          </h2>
          <p className="text-slate-600 max-w-md mx-auto mt-3">
            Fixed itineraries built from our most-loved routes — or tell us
            what you have in mind and we'll customize one.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 transition hover:-translate-y-1 ${
                p.popular
                  ? "bg-blue-950 text-white shadow-2xl shadow-blue-950/30 md:scale-105"
                  : "bg-white text-blue-950 border border-blue-100 shadow-sm hover:shadow-lg hover:shadow-blue-100"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-500 px-4 py-1 text-xs font-semibold tracking-wide text-white shadow-md">
                  Most Popular
                </span>
              )}

              <p
                className={`text-xs font-semibold tracking-[0.2em] uppercase mb-2 ${
                  p.popular ? "text-blue-300" : "text-blue-500"
                }`}
              >
                {p.days}
              </p>
              <h3 className="text-2xl font-serif font-bold mb-4">{p.name}</h3>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">{p.price}</span>
                <span className={p.popular ? "text-blue-300 text-sm" : "text-slate-500 text-sm"}>
                  {p.per}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        p.popular ? "bg-blue-500" : "bg-blue-600"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className={p.popular ? "text-blue-100" : "text-slate-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition ${
                  p.popular
                    ? "bg-blue-500 text-white hover:bg-blue-400"
                    : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                }`}
              >
                Book This Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;