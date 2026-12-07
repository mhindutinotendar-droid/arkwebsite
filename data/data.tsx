import React from "react";
import { ShieldCheck, MapPin, Handshake, Landmark, Headset } from "lucide-react";

export interface WhyChooseUsItem {
    icon: React.ReactNode;
    title: string;
    description: string;
    image: string;
}

export const whyChooseUsData: WhyChooseUsItem[] = [
    {
        icon: <ShieldCheck className="size-5 text-zinc-600" />,
        title: "Verified Property Listings",
        description: "Access a curated database of verified, high-quality properties, ensuring transparency and security in every transaction.",
        image: "/assets/house.png"
    },
    {
        icon: <MapPin className="size-5 text-zinc-600" />,
        title: "Expert Local Market Insights",
        description: "Make informed decisions with the help of our experienced agents who provide detailed analysis and neighborhood trends.",
        image: "/assets/galleryImage1.png"
    },
    {
        icon: <Handshake className="size-5 text-zinc-600" />,
        title: "Seamless Buying & Selling Process",
        description: "We guide you through every stage of your real estate transaction, from initial listing or search to final closing.",
        image: "/assets/galleryImage2.png"
    },
    {
        icon: <Landmark className="size-5 text-zinc-600" />,
        title: "Mortgage & Financing Support",
        description: "Find competitive financing options and custom mortgage structures through our network of trusted lending partners.",
        image: "/assets/galleryImage3.png"
    },
    {
        icon: <Headset className="size-5 text-zinc-600" />,
        title: "Dedicated Client Service",
        description: "Our team is available round-the-clock to address your questions and deliver personalized, professional support.",
        image: "/assets/galleryImage4.png"
    }
];

export interface TestimonialItem {
    name: string;
    location: string;
    avatar: string;
    text: string;
}

export const testimonialsCol1: TestimonialItem[] = [
    {
        name: "Michael Anderson",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "The entire buying process was seamless. We found our dream home faster than expected."
    },
    {
        name: "Sarah Thompson",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "Professional, responsive, and incredibly knowledgeable. They helped us secure the perfect waterfront property."
    },
    {
        name: "Emma Rodriguez",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "From property tours to closing, everything was handled professionally. I couldn't have asked for experience."
    },
    {
        name: "Moyo Snr Balo Timothy",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "They respond quickly and come across as true professionals."
    }
];

export const testimonialsCol2: TestimonialItem[] = [
    {
        name: "David Wilson",
        location: "Belvedere, Harare",          
        avatar: "/assets/arklogo.jpg",
        text: "Their local market expertise made all the difference. We sold our home above asking price within days."
    },
    {
        name: "Daniel Kim",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "From property tours to closing, everything was handled professionally. I couldn't have asked for experience."
    },
    {
        name: "James Parker",
        location: "Belvedere, Harare",
        avatar: "/assets/arklogo.jpg",
        text: "As a first-time homebuyer, I felt supported throughout the entire journey. Highly recommended."
    }
];
