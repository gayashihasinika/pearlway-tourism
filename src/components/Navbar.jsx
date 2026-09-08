import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    Bars3Icon,
    XMarkIcon,
    ChevronDownIcon,
} from "@heroicons/react/24/outline";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isExploreOpen, setIsExploreOpen] = useState(false);

    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsExploreOpen(false);
    }, [location.pathname]);

    const handleNavClick = () => {
        setIsMobileMenuOpen(false);
        setIsExploreOpen(false);
    };

    const scrollToSection = (id) => {
        setIsMobileMenuOpen(false);
        setIsExploreOpen(false);

        if (location.pathname !== "/") {
            window.location.href = `/#${id}`;
            return;
        }

        const element = document.getElementById(id);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    const navLinkClass = (path) => {
        const isActive = location.pathname === path;

        return `
            relative
            py-2
            text-sm
            font-medium
            transition-colors
            duration-200
            ${
                isScrolled
                    ? isActive
                        ? "text-green-800"
                        : "text-gray-700 hover:text-green-800"
                    : isActive
                        ? "text-white"
                        : "text-white/90 hover:text-white"
            }
        `;
    };

    return (
        <header
            className={`
                fixed
                left-0
                right-0
                top-0
                z-50
                transition-all
                duration-300
                ${
                    isScrolled
                        ? "bg-white/95 shadow-md backdrop-blur-md"
                        : "bg-transparent"
                }
            `}
        >
            <nav className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">

                    {/* =========================
                        LOGO
                    ========================== */}
                    <Link
                        to="/"
                        onClick={handleNavClick}
                        className="group flex items-center gap-3"
                    >
                        {/* Logo Icon */}
                        <div
                            className={`
                                flex
                                h-11
                                w-11
                                items-center
                                justify-center
                                rounded-full
                                border
                                transition-all
                                duration-300
                                ${
                                    isScrolled
                                        ? "border-green-700 bg-green-700 text-white"
                                        : "border-white/70 bg-white/10 text-white backdrop-blur-sm"
                                }
                            `}
                        >
                            <span className="text-lg font-bold">
                                P
                            </span>
                        </div>

                        {/* Logo Text */}
                        <div className="leading-none">
                            <div
                                className={`
                                    text-xl
                                    font-bold
                                    tracking-[0.18em]
                                    transition-colors
                                    duration-300
                                    ${
                                        isScrolled
                                            ? "text-gray-900"
                                            : "text-white"
                                    }
                                `}
                            >
                                PEARLWAY
                            </div>

                            <div
                                className={`
                                    mt-1
                                    text-[9px]
                                    font-medium
                                    tracking-[0.35em]
                                    transition-colors
                                    duration-300
                                    ${
                                        isScrolled
                                            ? "text-green-700"
                                            : "text-white/80"
                                    }
                                `}
                            >
                                SRI LANKA
                            </div>
                        </div>
                    </Link>

                    {/* =========================
                        DESKTOP NAVIGATION
                    ========================== */}
                    <div className="hidden items-center gap-8 lg:flex">

                        <Link
                            to="/"
                            className={navLinkClass("/")}
                        >
                            Home
                        </Link>

                        <Link
                            to="/destinations"
                            className={navLinkClass("/destinations")}
                        >
                            Destinations
                        </Link>

                        <Link
                            to="/hotels"
                            className={navLinkClass("/hotels")}
                        >
                            Hotels
                        </Link>

                        <Link
                            to="/things-to-do"
                            className={navLinkClass("/things-to-do")}
                        >
                            Things To Do
                        </Link>

                        <Link
                            to="/tour-packages"
                            className={navLinkClass("/tour-packages")}
                        >
                            Packages
                        </Link>

                        <Link
                            to="/travel-guide"
                            className={navLinkClass("/travel-guide")}
                        >
                            Travel Guide
                        </Link>
                    </div>

                    {/* =========================
                        DESKTOP CTA
                    ========================== */}
                    <div className="hidden lg:block">
                        <Link
                            to="/plan-your-trip"
                            className={`
                                inline-flex
                                items-center
                                justify-center
                                rounded-full
                                px-6
                                py-3
                                text-sm
                                font-semibold
                                transition-all
                                duration-300
                                ${
                                    isScrolled
                                        ? "bg-green-700 text-white shadow-sm hover:bg-green-800 hover:shadow-md"
                                        : "bg-white text-green-800 shadow-lg hover:bg-green-50"
                                }
                            `}
                        >
                            Plan Your Trip
                        </Link>
                    </div>

                    {/* =========================
                        MOBILE MENU BUTTON
                    ========================== */}
                    <button
                        type="button"
                        onClick={() =>
                            setIsMobileMenuOpen(!isMobileMenuOpen)
                        }
                        className={`
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-full
                            transition-colors
                            lg:hidden
                            ${
                                isScrolled
                                    ? "text-gray-900 hover:bg-gray-100"
                                    : "text-white hover:bg-white/10"
                            }
                        `}
                        aria-label={
                            isMobileMenuOpen
                                ? "Close menu"
                                : "Open menu"
                        }
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <XMarkIcon className="h-7 w-7" />
                        ) : (
                            <Bars3Icon className="h-7 w-7" />
                        )}
                    </button>
                </div>
            </nav>

            {/* =========================
                MOBILE NAVIGATION
            ========================== */}
            <div
                className={`
                    overflow-hidden
                    border-t
                    bg-white
                    transition-all
                    duration-300
                    lg:hidden
                    ${
                        isMobileMenuOpen
                            ? "max-h-[600px] opacity-100"
                            : "max-h-0 opacity-0"
                    }
                    ${
                        isScrolled
                            ? "border-gray-100"
                            : "border-gray-100"
                    }
                `}
            >
                <div className="mx-auto max-w-7xl px-5 py-5 sm:px-6">

                    <div className="flex flex-col gap-1">

                        <Link
                            to="/"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname === "/"
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Home
                        </Link>

                        <Link
                            to="/destinations"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname.startsWith(
                                        "/destinations"
                                    )
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Destinations
                        </Link>

                        <Link
                            to="/hotels"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname.startsWith(
                                        "/hotels"
                                    )
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Hotels
                        </Link>

                        <Link
                            to="/things-to-do"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname.startsWith(
                                        "/things-to-do"
                                    )
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Things To Do
                        </Link>

                        <Link
                            to="/tour-packages"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname.startsWith(
                                        "/tour-packages"
                                    )
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Tour Packages
                        </Link>

                        <Link
                            to="/travel-guide"
                            onClick={handleNavClick}
                            className={`
                                rounded-xl
                                px-4
                                py-3
                                text-sm
                                font-medium
                                transition-colors
                                ${
                                    location.pathname.startsWith(
                                        "/travel-guide"
                                    )
                                        ? "bg-green-50 text-green-800"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-green-800"
                                }
                            `}
                        >
                            Travel Guide
                        </Link>

                        {/* Mobile CTA */}
                        <Link
                            to="/plan-your-trip"
                            onClick={handleNavClick}
                            className="mt-3 flex items-center justify-center rounded-full bg-green-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-green-800"
                        >
                            Plan Your Trip
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;