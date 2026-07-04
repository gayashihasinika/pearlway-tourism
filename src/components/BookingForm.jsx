import React, { useState } from "react";

const fields = [
  { name: "name", label: "Your Name", type: "text", required: true, icon: "user" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, icon: "phone" },
  { name: "package", label: "Tour Package", type: "text", required: false, icon: "map" },
  { name: "date", label: "Travel Date", type: "date", required: false, icon: "calendar" },
  { name: "passengers", label: "Passengers", type: "number", required: false, icon: "users" },
];

const icons = {
  user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  phone:
    "M3 5a2 2 0 012-2h2.28a1 1 0 01.97.76l1.1 4.4a1 1 0 01-.5 1.11l-1.7.85a11.05 11.05 0 006.34 6.34l.85-1.7a1 1 0 011.11-.5l4.4 1.1a1 1 0 01.76.97V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z",
  map: "M9 20l-5.45-2.72A1 1 0 013 16.4V4.7a1 1 0 011.45-.9L9 6m0 14l6-3m-6 3V6m6 11l4.55 2.28A1 1 0 0021 18.3V6.6a1 1 0 00-.55-.9L15 3m0 14V3m0 0L9 6",
  calendar:
    "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  users:
    "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-4a4 4 0 100-8 4 4 0 000 8zm6 4a4 4 0 00-8 0",
};

function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    package: "",
    date: "",
    passengers: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();

    const message = `
Hello Pearlway Tours

Name: ${form.name}
Phone: ${form.phone}
Package: ${form.package}
Date: ${form.date}
Passengers: ${form.passengers}
    `;

    const url = `https://wa.me/94742284594?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-blue-950 py-20">
      {/* decorative glow, echoes the About section's wave/ocean motif */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-300 uppercase mb-3">
            Reserve Your Seat
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Book Your Tour
          </h2>
          <p className="text-blue-200 mt-3 max-w-md mx-auto">
            Fill in your details and we'll confirm everything with you over WhatsApp.
          </p>
        </div>

        <form
          onSubmit={sendWhatsApp}
          className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl shadow-blue-950/40 p-8 md:p-10 space-y-5"
        >
          {fields.map((f) => (
            <div key={f.name}>
              <label
                htmlFor={f.name}
                className="block text-sm font-medium text-blue-950 mb-1.5"
              >
                {f.label}
                {f.required && <span className="text-blue-500"> *</span>}
              </label>
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={icons[f.icon]} />
                </svg>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={
                    f.type === "date" || f.type === "number" ? "" : f.label
                  }
                  onChange={handleChange}
                  required={f.required}
                  min={f.type === "number" ? 1 : undefined}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M20.52 3.48A11.93 11.93 0 0012.02 0C5.5 0 .2 5.3.2 11.82c0 2.08.55 4.11 1.6 5.9L0 24l6.44-1.69a11.87 11.87 0 005.58 1.42h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.16-1.23-6.13-3.33-8.43zM12.03 21.5h-.01a9.7 9.7 0 01-4.94-1.35l-.35-.21-3.68.97.98-3.59-.23-.37a9.68 9.68 0 01-1.49-5.17c0-5.35 4.36-9.71 9.73-9.71a9.66 9.66 0 016.88 2.85 9.65 9.65 0 012.85 6.87c0 5.36-4.36 9.71-9.74 9.71zm5.33-7.28c-.29-.15-1.73-.86-2-.95-.27-.1-.46-.15-.66.14-.19.29-.76.95-.93 1.15-.17.19-.34.22-.63.07-.29-.15-1.23-.46-2.34-1.46-.87-.78-1.45-1.73-1.62-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.66-1.61-.91-2.2-.24-.58-.48-.5-.66-.51h-.56c-.19 0-.51.07-.78.36-.27.29-1.02 1-1.02 2.43 0 1.43 1.04 2.82 1.19 3.01.15.19 2.05 3.13 4.96 4.39.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.55-.08 1.73-.71 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.12-.26-.19-.55-.34z" />
            </svg>
            Send to WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}

export default BookingForm;