import React from 'react'
import { stack as BurgerMenu } from "react-burger-menu";
import { Heart, ShoppingBag, User, Menu as MenuIcon, X, HelpCircle, Package, MapPin } from "lucide-react";

export default function MobileMenu({ }) {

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
            bmMenuWrap: { position: "absolute", height: "100%" },
            bmMenu: {
                background: "#ff7334",  // main color
                height: "100%",
                padding: "2rem 1rem",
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
        <div>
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


            </BurgerMenu></div>
    )
}
