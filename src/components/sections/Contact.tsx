"use client";
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, } from 'lucide-react';


interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export const ContactSection: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API Call / Formspree / EmailJS integration
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto text-slate-100" id="contact">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent mb-4">
                    Get In Touch
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
                    Have a project in mind, a question, or just want to connect? Feel free to reach out!
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information & Socials */}
                <div className="space-y-8 flex flex-col justify-between">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold text-white">Let's talk about everything!</h3>
                        <p className="text-slate-400">
                            I'm open to freelance opportunities, full-time positions, or collaboration on exciting tech projects.
                        </p>

                        <div className="space-y-4 pt-4">
                            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Email Me</p>
                                    <a href="mailto:humaonkabir2003@gmail.com" className="text-sm md:text-base font-medium hover:text-blue-400 transition">
                                        humaonkabir2003@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                                <div className="p-3 bg-teal-500/10 text-teal-400 rounded-lg">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Call / WhatsApp</p>
                                    <a href="tel:+8801743637814" className="text-sm md:text-base font-medium hover:text-teal-400 transition">
                                        +880 1743637814
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Location</p>
                                    <p className="text-sm md:text-base font-medium text-slate-200">Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="pt-6 border-t border-slate-800">
                        <p className="text-sm text-slate-400 mb-4">Connect with me</p>
                        <div className="flex space-x-4">
                            <a
                                href="https://github.com/HKabir12"
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-blue-500 text-slate-300 hover:text-white transition"
                            >

                            </a>
                            <a
                                href="https://linkedin.com/in/humaonkabir12"
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-blue-500 text-slate-300 hover:text-white transition"
                            >

                            </a>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
                    {submitted ? (
                        <div className="h-full flex flex-col justify-center items-center text-center py-12 space-y-4">
                            <div className="p-4 bg-teal-500/10 text-teal-400 rounded-full">
                                <MessageSquare className="w-12 h-12" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                            <p className="text-slate-400 max-w-sm">
                                Thank you for reaching out. I'll get back to you as soon as possible!
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-4 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-sm rounded-lg transition"
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-100 placeholder-slate-600 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-100 placeholder-slate-600 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Project Inquiry"
                                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-100 placeholder-slate-600 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-100 placeholder-slate-600 transition resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-blue-500 to-teal-500 text-white font-medium hover:opacity-90 transition flex items-center justify-center space-x-2 disabled:opacity-50"
                            >
                                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};