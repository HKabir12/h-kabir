"use client";

import { useState, useEffect } from "react";
import { Home, Layers, Code2, Mail } from "lucide-react";
import Link from "next/link";

const navLinks = [
    { name: "Home", href: "#home", icon: Home },
    { name: "Ecosystem", href: "#ecosystem", icon: Layers },
    { name: "Projects", href: "#projects", icon: Code2 },
    { name: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isScrollingDown, setIsScrollingDown] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    // স্ক্রোল ডিরেকশন ট্র্যাক করার জন্য useEffect
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // ব্যাকগ্রাউন্ড ব্লার করার জন্য
            setIsScrolled(currentScrollY > 50);

            // নিচের দিকে স্ক্রোল করলে টপ ন্যাভবার হাইড করার লজিক (শুধু মোবাইলের জন্য)
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsScrollingDown(true); // Scrolling down
            } else {
                setIsScrollingDown(false); // Scrolling up
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <>
            {/* =========================================
                ১. টপ ন্যাভবার (Smart Hide On Scroll) 
            ========================================== */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    isScrolled
                        ? "bg-background/80 backdrop-blur-md border-b border-border py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
                        : "bg-transparent py-6"
                } ${
                    isScrollingDown ? "-translate-y-full md:translate-y-0" : "translate-y-0"
                }`}
            >
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
                    <Link href="#home" className="text-xl font-bold tracking-tighter text-white z-50">
                        H KABIR<span className="text-indigo-500">.</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-zinc-200 transition-colors duration-300"
                        >
                            Let's Talk
                        </Link>
                    </nav>
                    
                    <Link
                        href="#contact"
                        className="md:hidden px-4 py-2 bg-white text-black text-xs font-semibold rounded-lg hover:bg-zinc-200 transition-colors"
                    >
                        Talk
                    </Link>
                </div>
            </header>

            {/* =========================================
                ২. মোবাইল বটম ন্যাভবার
            ========================================== */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-xl border-t border-border/50 shadow-[0_-10px_40px_rgba(0,0,0,0.6)] pb-safe">
                <div className="flex justify-around items-center h-16 px-2">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-400 hover:text-indigo-400 transition-colors"
                            >
                                <Icon className="w-5 h-5" />
                                <span className="text-[10px] font-medium tracking-wide">
                                    {link.name}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}