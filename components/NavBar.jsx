'use client';

import React, { useState } from "react";
import { Heart, ShoppingBag, User, Menu as MenuIcon, X, HelpCircle, Package, MapPin } from "lucide-react";
import SearchWithButtonExample from "./ui/Search";
import { stack as BurgerMenu } from "react-burger-menu"; // using push animation
import { hover } from "framer-motion";



export default function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { label: "New", href: "/" },
        { label: "Mens", href: "/about" },
        { label: "Womens", href: "/services" },
        { label: "Kids", href: "/contact" },
        { label: "Sport", href: "/contact" },
    ];

    const topLinks = [
        { label: "Find a Store", href: "/help" },
        { label: "Help", href: "/track" },
        { label: "Join Us", href: "/contact" },
        { label: "Sign In", href: "/contact" },
    ];

    const items = [
        { icon: <HelpCircle className="w-6 h-6" />, label: "Help" },
        { icon: <ShoppingBag className="w-6 h-6" />, label: "Bag" },
        { icon: <Package className="w-6 h-6" />, label: "Orders" },
        { icon: <MapPin className="w-6 h-6" />, label: "Find a Store" },
    ];

    const burgerStyles = {
        bmBurgerButton: {
            position: "relative",
            width: "24px",
            height: "24px",
            hover: { background: "#d1d5db" },
        },
        bmBurgerBars: { background: "#ffffff" },
        bmBurgerBarsHover: { background: "#d1d5db" },
        bmMenuWrap: { position: "fixed", height: "100%" },
        bmMenu: {
            background: "#ff7334",  // main color
            height: "100%",
            padding: "3rem 2rem",
        },
        bmItem: {
            display: "block",
            color: "#ffffff",
            fontSize: "1.25rem",
            fontWeight: "700",
            marginBottom: "1.25rem",
            hover: { color: "#d1d5db" },
        },
        bmOverlay: {
            background: "transparent",

        },
    };

    return (
        <div id="outer-container">
            {/* TOP BAR (DESKTOP ONLY) */}
            <div className="hidden lg:flex items-center justify-between bg-gray-300 text-black font-semibold text-[12px] px-4 h-8">
                <a href="/">
                    <img src="/nike (1).png" alt="Nike Logo" className="pl-8 w-18 h-auto" />
                </a>
                <div className="flex items-center gap-2">
                    {topLinks.map((link, index) => (
                        <React.Fragment key={link.label}>
                            <a href={link.href} className="hover:text-gray-400 transition-colors">
                                {link.label}
                            </a>
                            {index < topLinks.length - 1 && <span className="mx-2">|</span>}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* MAIN NAV */}
            <nav className="flex items-center justify-between p-4 bg-[#ff7334] text-white h-24">
                {/* LOGO */}
                <a href="/">
                    <img src="/nike-acg-seeklogo.png" alt="Nike ACG Logo" className="w-24 h-auto" />
                </a>

                {/* MOBILE ACTIONS */}
                <div className="flex items-center gap-2 lg:hidden relative w-full justify-end pr-4">
                    <SearchWithButtonExample />

                    <button
                        aria-label="Profile"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <User className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Cart"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <ShoppingBag className="w-6 h-6" />
                    </button>

                    {/* Burger Menu */}
                    <div className="relative">
                       <BurgerMenu
  right
  isOpen={menuOpen}
  onStateChange={(state) => setMenuOpen(state.isOpen)}
  styles={{
    ...burgerStyles,
    bmMenu: {
      ...burgerStyles.bmMenu,
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',   // enable vertical scrolling
      height: '100vh',     // full viewport height
    },
  }}
  pageWrapId="page-wrap"
  outerContainerId="outer-container"
  customBurgerIcon={
    menuOpen
      ? <X className="w-6 h-6 text-white" />
      : <MenuIcon className="w-6 h-6 text-white" />
  }
>
  {/* NAV LINKS */}
  <div className="flex flex-col gap-4">
    {navLinks.map((link) => (
      <a
        key={link.label}
        href={link.href}
        className="menu-item flex justify-between items-center w-full group transition-colors"
        onClick={() => setMenuOpen(false)}
      >
        <span className="group-hover:text-gray-500 transition-colors">{link.label}</span>
        <span className="group-hover:text-gray-500 transition-colors">&gt;</span>
      </a>
    ))}
  </div>

  {/* EXTRA CONTENT BELOW LINKS */}
  <div className="mt-8 flex flex-col gap-6 px-2">
    {/* Logo */}
    <a href="/" className="w-full border-y-2 border-white py-2">
      <img src="/nike (1).png" alt="Nike Logo" className="mx-auto w-20 h-auto" />
    </a>

    {/* Promo text */}
    <div className="text-white text-sm lg:text-base mt-4">
      <p>
        Become a <span className="font-bold">Nike Member</span> for the best products, inspiration and stories in sport.{' '}
        <a href="/learn-more" className="text-gray-300 underline">
          Learn more
        </a>
      </p>
    </div>

    {/* Buttons */}
    <div className="flex gap-2 mt-5">
      <button className="text-sm text-white px-3 py-2 rounded-full tracking-wider uppercase font-bold bg-black hover:bg-[#99a1af] transition duration-200">
        Join Us
      </button>
      <button className="shadow-[inset_0_0_0_2px_#99a1af] text-sm text-black px-3 py-2 rounded-full tracking-wider uppercase font-bold bg-transparent hover:bg-[#99a1af] hover:text-white transition duration-200">
        Sign In
      </button>
    </div>

    {/* Icon menu */}
    <div className="flex flex-col gap-5 mt-10">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          {item.icon}
          <span className="text-sm font-semibold">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
</BurgerMenu>

                    </div>
                </div>

                {/* DESKTOP NAV LINKS */}
                <ul className="hidden lg:flex gap-5 font-bold text-white">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className="hover:underline hover:underline-offset-8 hover:text-gray-400 transition-colors"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* DESKTOP ACTION ICONS */}
                <div className="hidden lg:flex items-center gap-2">
                    <SearchWithButtonExample />

                    <button
                        aria-label="Favorites"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <Heart className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Profile"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <User className="w-6 h-6" />
                    </button>

                    <button
                        aria-label="Cart"
                        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-400 transition-colors"
                    >
                        <ShoppingBag className="w-6 h-6" />
                    </button>
                </div>
            </nav>

            {/* Page wrap for burger animation */}
            <main id="page-wrap">
                {/* Your page content goes here */}
            </main>
        </div>
    );
}
