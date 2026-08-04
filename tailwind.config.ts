import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030303", // পিওর ডার্ক ব্যাকগ্রাউন্ড
        foreground: "#f4f4f5", // অফ-হোয়াইট টেক্সট
        card: "#09090b",       // বেন্টো গ্রিড ও কার্ডের জন্য ডিপ চারকোল
        border: "#1e1e24",     // সূক্ষ্ম ও প্রফেশনাল বর্ডার লাইনের জন্য
        accent: {
          DEFAULT: "#6366f1",  // কাস্টম পার্পল/ইন্ডিগো গ্লো
          glow: "rgba(99, 102, 241, 0.15)",
        },
      },
    },
  },
  plugins: [],
};
export default config;