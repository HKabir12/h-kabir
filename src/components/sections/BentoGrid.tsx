"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Rocket, Database, Layout, BrainCircuit, Globe } from "lucide-react";

export default function BentoGrid() {
    // Framer Motion Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section className="py-4 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto relative">

            {/* Section Heading */}
            <div className="mb-8 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-white mb-4"
                >
                    My Ecosystem
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-zinc-400 text-lg max-w-2xl mx-auto"
                >
                    Bringing engineering precision and marketing strategy together to build products that perform and scale.
                </motion.p>
            </div>

            {/* Bento Grid Layout */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]"
            >

                {/* Card 1: Full-Stack Engineering (Spans 2 columns on desktop) */}
                <motion.div
                    variants={itemVariants}
                    className="md:col-span-2 group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-zinc-700 overflow-hidden transition-all duration-500"
                >
                    {/* Subtle Background Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all duration-500" />

                    <Code2 className="w-10 h-10 text-indigo-400 mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-3">Full-Stack Architecture</h3>
                    <p className="text-zinc-400 mb-6 max-w-md">
                        Specialized in building scalable, real-time web applications with modern tech stacks. Clean code, microservices, and performance optimization.
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                        {["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"].map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-medium text-zinc-300">
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Card 2: Digital Marketing & Growth (Spans 1 column) */}
                <motion.div
                    variants={itemVariants}
                    className="col-span-1 group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-zinc-700 overflow-hidden transition-all duration-500 flex flex-col justify-between"
                >
                    <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all duration-500" />

                    <div>
                        <BarChart3 className="w-10 h-10 text-purple-400 mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-3">Growth & SEO</h3>
                        <p className="text-zinc-400">
                            Data-driven digital marketing. Bridging the gap between a great product and its target audience through conversion optimization.
                        </p>
                    </div>
                </motion.div>

                {/* Card 3: Academic Background - IIT JU (Spans 1 column) */}
                <motion.div
                    variants={itemVariants}
                    className="col-span-1 group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-zinc-700 overflow-hidden transition-all duration-500"
                >
                    <BrainCircuit className="w-10 h-10 text-blue-400 mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-3">IIT, Jahangirnagar</h3>
                    <p className="text-zinc-400">
                        Solidifying algorithmic problem-solving and software engineering fundamentals at one of the country's top tech institutions.
                    </p>
                </motion.div>

                {/* Card 4: Leadership - NexovateLabs (Spans 2 columns) */}
                <motion.div
                    variants={itemVariants}
                    className="md:col-span-2 group relative p-8 rounded-3xl bg-gradient-to-br from-card to-zinc-900/50 border border-border/50 hover:border-zinc-700 overflow-hidden transition-all duration-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>

                    <div className="relative z-10 max-w-lg">
                        <Rocket className="w-10 h-10 text-pink-400 mb-6" />
                        <h3 className="text-2xl font-bold text-white mb-2">Co-Founder @ NexovateLabs</h3>
                        <p className="text-zinc-400">
                            Leading a tech agency to deliver high-quality digital solutions. Managing cross-functional teams, client communications, and product delivery roadmaps.
                        </p>
                    </div>

                    <a
                        href="https://www.nexovatelabs.com" // NexovateLabs এর লিংক দিতে পারেন
                        target="_blank"
                        className="target-blank relative z-10 px-6 py-3 bg-zinc-800 hover:bg-white hover:text-black text-white font-medium rounded-xl transition-colors duration-300 whitespace-nowrap"
                    >
                        Visit Agency
                    </a>
                </motion.div>

            </motion.div>
        </section>
    );
}