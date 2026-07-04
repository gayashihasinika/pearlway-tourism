import React from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Fleet", href: "#fleet" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "M22 12a10 10 0 10-11.5 9.87v-6.98H7.9V12h2.6V9.8c0-2.57 1.53-4 3.87-4 1.12 0 2.3.2 2.3.2v2.53h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.89h-2.4v6.98A10 10 0 0022 12z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "M12 2.2c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.7 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.22-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.2 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85C2.42 3.93 3.94 2.38 7.2 2.27 8.42 2.2 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.5 0-4.73.07-2.27.1-3.3 1.16-3.4 3.4C3.8 8.5 3.8 8.85 3.8 12s0 3.5.07 4.73c.1 2.24 1.13 3.3 3.4 3.4 1.23.06 1.59.07 4.73.07s3.5 0 4.73-.07c2.27-.1 3.3-1.16 3.4-3.4.06-1.23.07-1.59.07-4.73s0-3.5-.07-4.73c-.1-2.24-1.14-3.3-3.4-3.4C15.5 4 15.14 4 12 4zm0 3.3a4.7 4.7 0 110 9.4 4.7 4.7 0 010-9.4zm0 1.8a2.9 2.9 0 100 5.8 2.9 2.9 0 000-5.8zm4.9-2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/94742284594",
    icon: "M20.52 3.48A11.93 11.93 0 0012.02 0C5.5 0 .2 5.3.2 11.82c0 2.08.55 4.11 1.6 5.9L0 24l6.44-1.69a11.87 11.87 0 005.58 1.42h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.16-1.23-6.13-3.33-8.43zM12.03 21.5h-.01a9.7 9.7 0 01-4.94-1.35l-.35-.21-3.68.97.98-3.59-.23-.37a9.68 9.68 0 01-1.49-5.17c0-5.35 4.36-9.71 9.73-9.71a9.66 9.66 0 016.88 2.85 9.65 9.65 0 012.85 6.87c0 5.36-4.36 9.71-9.74 9.71z",
  },
];

function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">
            Pearlway Tours
          </h3>
          <p className="text-sm text-blue-300">
            Private tours and travel services across Sri Lanka.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs font-semibold text-blue-400 uppercase mb-4">
            Quick Links
          </p>

          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-sm text-blue-200 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <p className="text-xs font-semibold text-blue-400 uppercase mb-4">
            Get In Touch
          </p>

          <ul className="text-sm text-blue-200 space-y-1">
            <li>+94 74 228 4594</li>
            <li>pearlwaytours@gmail.com</li>
            <li>Colombo, Sri Lanka</li>
          </ul>

          <div className="flex gap-3 mt-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-blue-200 hover:bg-blue-600 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path d={s.icon} fill="currentColor" />
                </svg>
              </a>
            ))}
          </div>
        </div>

      </div>

      <div className="border-t border-blue-900 text-center text-xs text-blue-400 py-5">
        © 2026 Pearlway Tours. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;