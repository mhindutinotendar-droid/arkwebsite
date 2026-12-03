
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const teamMembers = [
    {
        image: "/assets/galleryImage1.png",
        name: "Team Member One",
        position: "Managing Director",
        intro: "Leading our vision and delivering exceptional property solutions."
    },
    {
        image: "/assets/galleryImage2.png",
        name: "Team Member Two",
        position: "Property Consultant",
        intro: "Helping clients find the right property opportunities."
    },
    {
        image: "/assets/galleryImage3.png",
        name: "Team Member Three",
        position: "Property Valuer",
        intro: "Providing professional property valuation and market insights."
    },
    {
        image: "/assets/galleryImage4.png",
        name: "Team Member Four",
        position: "Sales Executive",
        intro: "Connecting people with properties that match their goals."
    },
    {
        image: "/assets/galleryImage1.png",
        name: "Team Member Five",
        position: "Property Manager",
        intro: "Ensuring properties are professionally managed."
    },
    {
        image: "/assets/galleryImage2.png",
        name: "Team Member Six",
        position: "Marketing Executive",
        intro: "Building relationships and showcasing exceptional properties."
    },
    {
        image: "/assets/galleryImage3.png",
        name: "Team Member Seven",
        position: "Real Estate Consultant",
        intro: "Offering guidance throughout every property journey."
    },
    {
        image: "/assets/galleryImage4.png",
        name: "Team Member Eight",
        position: "Client Relations",
        intro: "Making every client experience seamless and personal."
    },
];

export function Gallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const track = trackRef.current;

        if (!container || !track) return;

        const handleScroll = () => {
            const rect = container.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            const totalHeight = rect.height;
            const scrolled = -rect.top;
            const maxScroll = totalHeight - viewHeight;

            if (maxScroll <= 0) return;

            const progress = Math.max(
                0,
                Math.min(1, scrolled / maxScroll)
            );

            const limit = Math.max(
                0,
                track.scrollWidth - window.innerWidth
            );

            track.style.transform = `translateX(-${progress * limit}px)`;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);

        const timer = setTimeout(handleScroll, 100);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            clearTimeout(timer);
        };
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-[180vh] w-full bg-white"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

                {/* Section Heading */}
                <div className="px-6 md:px-16 lg:px-24 xl:px-32 mb-8">
                    <p className="text-[#D62029] text-sm uppercase tracking-[0.25em] font-medium">
                        The People Behind Our Success
                    </p>

                    <h2 className="text-4xl md:text-5xl font-medium text-zinc-900 mt-3">
                        Meet Our Team<span className="text-[#D62029]">.</span>
                    </h2>

                    <p className="text-zinc-500 mt-3 max-w-lg text-sm md:text-base">
                        A dedicated team of property professionals committed
                        to delivering excellence and building lasting relationships.
                    </p>
                </div>

                {/* Horizontal Team Track */}
                <div
                    ref={trackRef}
                    className="flex gap-5 px-6 md:px-16 lg:px-24 xl:px-32 py-6 w-max will-change-transform"
                >
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="group relative w-[270px] md:w-[320px] h-[390px] md:h-[450px] shrink-0 overflow-hidden cursor-pointer bg-zinc-200"
                        >
                            {/* Team Image */}
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                sizes="(max-width: 768px) 270px, 320px"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />

                            {/* Red Overlay */}
                            <div className="absolute inset-0 bg-[#D62029]/0 group-hover:bg-[#D62029]/85 transition-all duration-500 ease-in-out" />

                            {/* Default Bottom Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500" />

                            {/* Team Details */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">

                                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">

                                    <p className="text-xs uppercase tracking-[0.2em] text-white/80 mb-2">
                                        {member.position}
                                    </p>

                                    <h3 className="text-2xl font-medium">
                                        {member.name}
                                    </h3>

                                    {/* Introduction */}
                                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                                        <div className="overflow-hidden">
                                            <p className="text-sm text-white/90 mt-3 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                                {member.intro}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="w-10 h-[2px] bg-white mt-4 group-hover:w-16 transition-all duration-500" />

                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Bottom Label */}
                <div className="flex justify-between items-center px-6 md:px-16 lg:px-24 xl:px-32 mt-5">
                    <p className="text-xs uppercase tracking-widest text-zinc-400">
                        Our People · Our Strength
                    </p>

                    <p className="text-xs text-zinc-400">
                        Scroll to Explore →
                    </p>
                </div>

            </div>
        </section>
    );
}
