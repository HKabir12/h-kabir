"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitFork, Library, Sparkles } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col  lg:flex-row items-center justify-between px-6 md:px-12 lg:px-24 py-20 md:py-10 max-w-7xl mx-auto gap-12 overflow-hidden">

            {/* ব্যাকগ্রাউন্ড সূক্ষ্ম গ্লো ইফেক্ট */}
            <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[120px] pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none -z-10" />

            {/* বাম পাশ: টেক্সট ও কন্টেন্ট */}
            <div className="flex-1 text-center lg:text-left z-10">

                {/* ছোট ব্যাজ বা ট্যাগ */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-full text-xs font-medium text-zinc-400 mb-6 mx-auto lg:mx-0"
                >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                    <span>Full-Stack Engineer & Growth Specialist</span>
                </motion.div>

                {/* মেইন হেডলাইন (H1) */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500 leading-[1.15]"
                >
                    Engineering Systems. <br className="hidden md:block" />
                    <span className="text-indigo-400">Driving Digital Growth.</span>
                </motion.h1>

                {/* সাব-টেক্সট / ডেসক্রিপশন */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-base md:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                >
                    A Software Engineering student at <span className="text-white font-medium">IIT, Jahangirnagar University</span> and Co-Founder of <span className="text-white font-medium">NexovateLabs</span>. I blend full-stack engineering with data-driven digital marketing to architect high-conversion digital ecosystems that drive real business growth.
                </motion.p>

                {/* কল-টু-অ্যাকশন (CTA) বাটনসমূহ */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                >
                    {/* প্রাইমারি বাটন */}
                    <a
                        href="#projects"
                        className="group relative inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl text-sm transition-all duration-300 hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] w-full sm:w-auto justify-center"
                    >
                        Explore My Work
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    {/* সেকেন্ডারি বাটন / সোশ্যাল লিঙ্কস */}
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
                        <a
                            href="https://github.com" // আপনার গিটহাব লিঙ্ক দিন
                            target="_blank"
                            className="p-3 bg-card border border-border rounded-xl text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-300"
                            title="GitHub"
                        >
                            <GitFork className="w-5 h-5" />
                        </a>
                        <a
                            href="https://linkedin.com" // আপনার লিংকডইন লিঙ্ক দিন
                            target="_blank"
                            className="p-3 bg-card border border-border rounded-xl text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-300"
                            title="LinkedIn"
                        >
                            <Library className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* ডান পাশ: প্রিমিয়াম প্রফেশনাল ইমেজ */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex-1 flex justify-center items-center relative z-10 w-full"
            >
                {/* ছবির পেছনের গ্লোয়িং ফ্রেম */}
                <div className="relative w-[280px] h-[360px] md:w-[340px] md:h-[440px] group">

                    {/* ব্যাকগ্রাউন্ড নিয়ন বর্ডার লাইট (Hover করলে জ্বলবে) */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40" />

                    {/* মেইন ইমেজ কন্টেইনার */}
                    <div className="relative w-full h-full rounded-2xl border border-border/80 bg-card overflow-hidden p-3 transition-all duration-500 group-hover:border-zinc-700 shadow-2xl">

                        {/* আপনার ছবি এখানে আসবে */}
                        <div className="relative w-full h-full rounded-xl overflow-hidden bg-zinc-900">
                            <Image
                                src="/images/kabir.png" // আপনার ছবির পাথ দিন
                                alt="Portrait of H Kabir"
                                fill
                                priority
                                className="object-cover transition-all duration-700 group-hover:scale-105 grayscale-[30%] group-hover:grayscale-0"
                                sizes="(max-w-768px) 100vw, 340px"
                            />

                            {/* ভিনিয়েট ইফেক্ট (নিচের অংশ ব্যাকগ্রাউন্ডের সাথে মিশে যাওয়ার জন্য) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60 pointer-events-none" />
                        </div>

                    </div>

                    {/* ছবির কোণায় একটি ছোট মিনিমাল ডেকোরেশন এলিমেন্ট */}
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-zinc-800 rounded-br-xl pointer-events-none transition-all duration-500 group-hover:border-indigo-500" />
                </div>
            </motion.div>

        </section>
    );
}