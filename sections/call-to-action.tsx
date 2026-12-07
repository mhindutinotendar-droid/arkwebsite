
"use client";

import { useState } from "react";
import { MoveRight, X } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const galleryImage1 = "/assets/image1.jpg";
const galleryImage2 = "/assets/image2.jpg";
const galleryImage3 = "/assets/image3.jpg";

export function CallToAction() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-36 px-4 md:px-16 lg:px-24 xl:px-32 w-full flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <div className="relative w-full max-w-sm overflow-hidden md:max-w-[300px] h-[200px] md:h-[220px] mb-32 flex justify-center items-center md:overflow-visible group/cta-images select-none">

          <Image
            height={300}
            width={300}
            src={galleryImage1}
            alt="Luxury Space 1"
            onClick={() => setSelectedImage(galleryImage1)}
            className="absolute w-[200px] md:w-[300px] h-[200px] md:h-[300px] object-cover rounded-[10px] transition-all duration-500 ease-out z-0 origin-bottom-right -rotate-12 translate-x-[-170px] translate-y-4 group-hover/cta-images:translate-x-[-220px] group-hover/cta-images:rotate-[-16deg] group-hover/cta-images:translate-y-2 cursor-pointer"
          />

          <Image
            height={300}
            width={300}
            src={galleryImage3}
            alt="Luxury Space 3"
            onClick={() => setSelectedImage(galleryImage3)}
            className="absolute w-[200px] md:w-[300px] h-[200px] md:h-[300px] object-cover rounded-[10px] transition-all duration-500 ease-out z-0 origin-bottom-left rotate-12 translate-x-[170px] translate-y-4 group-hover/cta-images:translate-x-[220px] group-hover/cta-images:rotate-16 group-hover/cta-images:translate-y-2 cursor-pointer"
          />

          <Image
            height={300}
            width={300}
            src={galleryImage2}
            alt="Luxury Space 2"
            onClick={() => setSelectedImage(galleryImage2)}
            className="absolute w-[200px] md:w-[300px] h-[200px] md:h-[300px] object-cover rounded-[10px] transition-all duration-500 ease-out z-10 translate-y-[-10px] group-hover/cta-images:translate-y-[-22px] group-hover/cta-images:scale-105 cursor-pointer"
          />
        </div>

        <motion.h2
          className="text-3xl md:text-[40px] text-zinc-800 tracking-tight max-w-[520px] mb-3"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
        >
          Find the Perfect Property for Your Lifestyle
        </motion.h2>

        <motion.p
          className="text-zinc-500 text-sm max-w-[400px] mb-7"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
          Explore premium homes, modern apartments and investment opportunities in the most desirable locations.
        </motion.p>

        <motion.button
          className="bg-[#D62029] hover:bg-zinc-900 text-white text-sm px-5 py-3.5 rounded-lg transition-all duration-200 flex items-center gap-2 group cursor-pointer"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
          <span>Browse Properties</span>
          <MoveRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </motion.button>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-red-500"
          >
            <X size={32} />
          </button>

          <Image
            src={selectedImage}
            alt="Selected luxury property"
            width={300}
            height={300}      
            className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg"
          />
        </div>
      )}
    </section>
  );
}
