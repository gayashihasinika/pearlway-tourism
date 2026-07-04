import React from "react";

const contactItems = [
  {
    label: "Call Us",
    value: "+94 74 228 4594",
    href: "tel:+94742284594",
    icon: "M3 5a2 2 0 012-2h2.28a1 1 0 01.97.76l1.1 4.4a1 1 0 01-.5 1.11l-1.7.85a11.05 11.05 0 006.34 6.34l.85-1.7a1 1 0 011.11-.5l4.4 1.1a1 1 0 01.76.97V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z",
  },
  {
    label: "Email Us",
    value: "pearlwaytours@gmail.com",
    href: "mailto:pearlwaytours@gmail.com",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Visit Us",
    value: "Colombo, Sri Lanka",
    href: "https://maps.google.com/?q=Colombo,Sri+Lanka",
    icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

function Contact() {
  return (
    <section id="contact-info" className="relative overflow-hidden bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <span className="text-blue-600 uppercase text-xs font-semibold tracking-widest">
          Get In Touch
        </span>

        <h2 className="text-4xl font-bold text-blue-900 mt-2">
          Contact Us
        </h2>

        <p className="text-gray-600 mt-3 mb-10 max-w-md mx-auto">
          Have a question or ready to plan your trip? Reach out — we reply fast.
        </p>

        {/* GRID */}
        <div className="grid sm:grid-cols-3 gap-6">

          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "Visit Us" ? "_blank" : undefined}
              rel={item.label === "Visit Us" ? "noreferrer" : undefined}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/40 px-6 py-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white group-hover:bg-blue-700">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={item.icon}
                  />
                </svg>
              </span>

              <p className="text-sm font-semibold uppercase text-blue-900">
                {item.label}
              </p>

              <p className="text-sm text-gray-600">{item.value}</p>
            </a>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Contact;