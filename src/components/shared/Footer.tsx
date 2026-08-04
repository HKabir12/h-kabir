import Link from "next/link";
import { GitGraph, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        // মোবাইলের জন্য pb-24 দেওয়া হয়েছে যাতে বটম ন্যাভবারের নিচে ঢাকা না পড়ে
        <footer className="border-t border-border/50 bg-background pt-16 pb-24 md:pb-8 relative overflow-hidden">

            {/* ব্যাকগ্রাউন্ডে সূক্ষ্ম গ্লো ইফেক্ট */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-indigo-500/10 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-start gap-12 z-10 relative">

                {/* ব্র্যান্ড এবং ইনফো */}
                <div className="flex flex-col gap-4 max-w-sm">
                    <Link href="#home" className="text-2xl font-bold tracking-tighter text-white">
                        H KABIR<span className="text-indigo-500">.</span>
                    </Link>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                        Architecting scalable systems and driving digital growth. Blending engineering precision with marketing strategy.
                    </p>

                    {/* লাইভ স্ট্যাটাস ইন্ডিকেটর (Blinking Dot) */}
                    <div className="flex items-center gap-2 mt-2">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-medium text-zinc-300">Available for new opportunities</span>
                    </div>
                </div>

                {/* লিংকস কন্টেইনার */}
                <div className="flex flex-col sm:flex-row gap-12 md:gap-24 w-full md:w-auto mt-6 md:mt-0">

                    {/* ন্যাভিগেশন লিংক */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white font-semibold text-sm tracking-wide">Navigation</h4>
                        <nav className="flex flex-col gap-3">
                            <Link href="#home" className="text-sm text-zinc-400 hover:text-indigo-400 transition-colors">Home</Link>
                            <Link href="#ecosystem" className="text-sm text-zinc-400 hover:text-indigo-400 transition-colors">Ecosystem</Link>
                            <Link href="#projects" className="text-sm text-zinc-400 hover:text-indigo-400 transition-colors">Projects</Link>
                            <Link href="#contact" className="text-sm text-zinc-400 hover:text-indigo-400 transition-colors">Contact</Link>
                        </nav>
                    </div>

                    {/* সোশ্যাল লিংক */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-white font-semibold text-sm tracking-wide">Connect</h4>
                        <div className="flex flex-col gap-3">
                            <a href="https://github.com/HKabir12" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors group">
                                <GitGraph className="w-4 h-4 group-hover:text-indigo-400 transition-colors" /> GitHub
                            </a>
                            <a href="https://linkedin.com/in/humaonkabir12" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors group">
                                <span className="w-4 h-4 flex items-center justify-center rounded text-[10px] bg-zinc-700 group-hover:bg-indigo-500 transition-colors">in</span> LinkedIn
                            </a>
                            <a href="mailto:humaonkabir2003@gmail.com" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors group">
                                <Mail className="w-4 h-4 group-hover:text-indigo-400 transition-colors" /> Email
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* নিচের কপিরাইট অংশ */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4 z-10 relative">
                <p className="text-xs text-zinc-500">
                    © {currentYear} Humaon Kabir. All rights reserved.
                </p>

            </div>
        </footer>
    );
}