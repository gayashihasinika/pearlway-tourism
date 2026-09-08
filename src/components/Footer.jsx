import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    MapPinIcon,
    PhoneIcon,
    EnvelopeIcon,
} from "@heroicons/react/24/outline";

const destinationLinks = [
    { label: "Ella", href: "/destinations/ella" },
    { label: "Sigiriya", href: "/destinations/sigiriya" },
    { label: "Kandy", href: "/destinations/kandy" },
    { label: "Galle", href: "/destinations/galle" },
    { label: "Mirissa", href: "/destinations/mirissa" },
    { label: "Yala", href: "/destinations/yala" },
];

const exploreLinks = [
    { label: "Destinations", href: "/destinations" },
    { label: "Things To Do", href: "/things-to-do" },
    { label: "Hotels", href: "/hotels" },
    { label: "Tour Packages", href: "/tour-packages" },
    { label: "Travel Guide", href: "/travel-guide" },
    { label: "Plan Your Trip", href: "/plan-your-trip" },
];

const socials = [
    {
        label: "Facebook",
        href: "https://facebook.com",
        icon: (
            <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
            >
                <path d="M22 12a10 10 0 10-11.5 9.87v-6.98H7.9V12h2.6V9.8c0-2.57 1.53-4 3.87-4 1.12 0 2.3.2 2.3.2v2.53h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.89h-2.4v6.98A10 10 0 0022 12z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "https://instagram.com",
        icon: (
            <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/94742284594",
        icon: (
            <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
            >
                <path d="M20.52 3.48A11.93 11.93 0 0012.02 0C5.5 0 .2 5.3.2 11.82c0 2.08.55 4.11 1.6 5.9L0 24l6.44-1.69a11.87 11.87 0 005.58 1.42h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.16-1.23-6.13-3.33-8.43zM12.03 21.5h-.01a9.7 9.7 0 01-4.94-1.35l-.35-.21-3.68.97.98-3.59-.23-.37a9.68 9.68 0 01-1.49-5.17c0-5.35 4.36-9.71 9.73-9.71a9.66 9.66 0 016.88 2.85 9.65 9.65 0 012.85 6.87c0 5.36-4.36 9.71-9.74 9.71z" />
            </svg>
        ),
    },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#083B26] text-white">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">

                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

                    {/* Brand */}
                    <div className="max-w-sm">

                        {/* Logo */}
                        <Link
                            to="/"
                            className="inline-flex items-center gap-3"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10">
                                <span className="text-xl font-bold text-white">
                                    P
                                </span>
                            </div>

                            <div>
                                <span className="block text-xl font-bold tracking-tight text-white">
                                    PearlWay
                                </span>

                                <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                                    Sri Lanka
                                </span>
                            </div>
                        </Link>

                        <p className="mt-6 text-sm leading-7 text-white/65">
                            Discover the beauty, culture, adventure and
                            unforgettable experiences of Sri Lanka with
                            PearlWay.
                        </p>

                        <p className="mt-4 text-sm font-medium italic text-white/80">
                            Discover. Stay. Experience.
                        </p>

                        {/* Socials */}
                        <div className="mt-7 flex items-center gap-3">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/65 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-3.5">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                            Destinations
                        </h3>

                        <ul className="mt-6 space-y-3.5">
                            {destinationLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                            Get In Touch
                        </h3>

                        <div className="mt-6 space-y-5">

                            {/* Location */}
                            <div className="flex items-start gap-3">
                                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Colombo, Sri Lanka
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-white/50">
                                        Pearl of the Indian Ocean
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <a
                                href="tel:+94742284594"
                                className="flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-white"
                            >
                                <PhoneIcon className="h-5 w-5 shrink-0 text-[#C89B3C]" />

                                <span>
                                    +94 74 228 4594
                                </span>
                            </a>

                            {/* Email */}
                            <a
                                href="mailto:pearlwaytours@gmail.com"
                                className="flex items-start gap-3 text-sm text-white/65 transition-colors hover:text-white"
                            >
                                <EnvelopeIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />

                                <span className="break-all">
                                    pearlwaytours@gmail.com
                                </span>
                            </a>
                        </div>

                        {/* Plan CTA */}
                        <Link
                            to="/plan-your-trip"
                            className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#C89B3C]"
                        >
                            Plan your trip

                            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-12 h-px bg-white/10" />

                {/* Bottom Area */}
                <div className="flex flex-col gap-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">

                    <p>
                        © {currentYear} PearlWay Sri Lanka. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        <Link
                            to="/travel-guide"
                            className="transition-colors hover:text-white"
                        >
                            Travel Guide
                        </Link>

                        <Link
                            to="/plan-your-trip"
                            className="transition-colors hover:text-white"
                        >
                            Plan Your Trip
                        </Link>

                        <Link
                            to="/destinations"
                            className="transition-colors hover:text-white"
                        >
                            Explore Sri Lanka
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Brand Strip */}
            <div className="border-t border-white/10 bg-[#062F1F]">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-white/35">
                        Your Journey Through Sri Lanka
                    </p>

                    <p className="text-[11px] text-white/30">
                        Discover Sri Lanka. Your way.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;