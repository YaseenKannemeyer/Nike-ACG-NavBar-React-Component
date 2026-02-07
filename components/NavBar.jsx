import React from "react";
import { Heart, Search, ShoppingBag, User, Menu } from "lucide-react";
import SearchWithButtonExample from "./ui/Search";


export default function NavBar() {
    const navLinks = [
        { label: "New", href: "/" },
        { label: "Mens", href: "/about" },
        { label: "Womens", href: "/services" },
        { label: "Kids", href: "/contact" },
        { label: "Sport", href: "/contact" },
    ];

    const topLinks = [
        { label: "Find a Store", href: "/help" },
        { label: "help", href: "/track" },
        { label: "Join Us", href: "/contact" },
        { label: "Sign In", href: "/contact" },
    ];

    return (
        <div>
            {/* Top small bar - only on large screens */}
            <div className="hidden lg:flex items-center justify-between bg-gray-300 text-black font-semibold text-[12px] px-4  h-8">
                {/* Left Logo */}
                <a href="/">
                    <img src="/nike (1).png" alt="Nike Logo" className="pl-8 w-18 h-auto" />
                </a>

                {/* Right Links */}
                <div className="flex items-center gap-2">
                    {topLinks.map((link, index) => (
                        <React.Fragment key={link.label}>
                            <a href={link.href} className="hover:text-gray-400 transition-colors duration-200">
                                {link.label}
                            </a>
                            {index < topLinks.length - 1 && <span className="mx-2">|</span>}
                        </React.Fragment>
                    ))}
                </div>
            </div>



            {/* Main navbar */}
            <nav className="flex items-center justify-between p-4 bg-orange-600 text-white h-24">
                {/* Logo */}
                <a href="/">
                    <img src="/nike-acg-seeklogo.png" alt="Nike Logo" className="p-0 w-24 h-auto" />
                </a>



                {/* Navigation Links */}
                <ul className="hidden lg:flex gap-5 font-bold text-white" >
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a href={link.href}   className="hover:underline hover:underline-offset-8 hover:text-gray-400 transition-colors duration-200"
>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <SearchWithButtonExample />

                    <button
                        aria-label="Favorites"
                        className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <Heart className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Profile"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors lg:hidden"
                    >
                        <User className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Cart"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <ShoppingBag className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Menu"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors lg:hidden"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </nav>
        </div>
    );
}
