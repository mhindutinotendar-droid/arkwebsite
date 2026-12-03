
"use client";

import { HomeIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const slides = [
    {
        image: "/hero-image.png",
        title: "Helping You Find the Perfect Place to Call Home",
        description:
            "Discover exceptional properties, expert advice and a seamless buying or selling experience tailored to your goals.",
    },
    {
        image: "/hero-image1.jpg",
        title: "Discover Spaces That Inspire Your Lifestyle",
        description:
            "Explore exceptional homes and properties designed around your comfort, ambitions and way of life.",
    },
    {
        image: "/hero-image-3.png",
        title: "Your Next Investment Starts Here",
        description:
            "Make confident property decisions with expert guidance in property sales, valuation and investment.",
    },
];

export function HeroSection() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.section
            className="relative flex flex-col items-center justify-center min-h-screen bg-black px-4 w-full overflow-hidden"
            initial={{ opacity: 0.4 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Background Image Carousel */}
            <AnimatePresence mode="sync">
                <motion.div
                    key={current}
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${slides[current].image})`,
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                />
            </AnimatePresence>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col items-center">

                <motion.div
                    className="bg-white/20 backdrop-blur text-sm text-white pl-2 pr-4 py-1 rounded-full flex items-center gap-2 border border-white/20"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <HomeIcon size={16} />
                    <p>Management | Valuation | Sales | Consultancy</p>
                </motion.div>

                {/* Animated Heading and Description */}
                <div className="max-w-3xl text-center mt-5">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ y: 35, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -25, opacity: 0 }}
                            transition={{ duration: 0.7, ease: "easeInOut" }}
                        >
                            <h1 className="text-5xl md:text-[64px] text-zinc-50 font-medium leading-tight">
                                {slides[current].title}
                            </h1>

                            <p className="text-white max-w-xl mx-auto mt-3">
                                {slides[current].description}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Buttons */}
                <motion.div
                    className="flex items-center gap-4 mt-8"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <button className="bg-zinc-50 hover:bg-zinc-200 px-6 py-2.5 rounded-md text-zinc-800 text-sm font-medium cursor-pointer transition">
                        View Listings
                    </button>

                    <button className="border border-slate-200 text-zinc-50 px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer transition group">
                        <div className="relative overflow-hidden">
                            <span className="block transition-transform duration-200 group-hover:-translate-y-full">
                                Talk to An Agent
                            </span>
                            <span className="absolute top-0 left-0 block transition-transform duration-200 group-hover:translate-y-0 translate-y-full">
                                Book a Call
                            </span>
                        </div>
                    </button>
                </motion.div>

                {/* Carousel Indicators */}
                <div className="flex items-center gap-2 mt-10">
                    {slides.map((slide, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-500 ${
                                current === index
                                    ? "w-10 bg-white"
                                    : "w-4 bg-white/40 hover:bg-white/70"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
