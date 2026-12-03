"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Purpose = "Sell" | "Rent";
type Category = "Residential" | "Commercial";
type YesNo = "Yes" | "No";

const RESIDENTIAL_TYPES = ["Apartment", "Villa", "Townhouse", "Penthouse", "Other"];
const COMMERCIAL_TYPES = ["Shop", "Office", "Warehouse", "Land", "Other"];

export const OPEN_SELL_RENT_EVENT = "open-sell-rent";

const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 transition-colors";
const labelClass = "text-xs font-medium text-zinc-700";

export function SellRentTab() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handler = () => setOpen(true);
        window.addEventListener(OPEN_SELL_RENT_EVENT, handler);
        return () => window.removeEventListener(OPEN_SELL_RENT_EVENT, handler);
    }, []);

    return (
        <>
            <motion.button
                type="button"
                onClick={() => setOpen(true)}
                className="group mt-16 md:mt-20 mx-auto w-full max-w-4xl text-left rounded-2xl bg-zinc-900 text-white px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors duration-300 hover:bg-zinc-800 cursor-pointer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <span className="flex items-center gap-5">
                    <span className="shrink-0 bg-white p-2 rounded-lg" aria-hidden="true">
                        <DummyQrCode className="w-14 h-14 md:w-16 md:h-16 text-zinc-900" />
                    </span>
                    <span>
                        <span className="block text-xl md:text-2xl">Sell or Rent Your Property with Confidence</span>
                        <span className="block text-sm text-zinc-300 mt-1.5">
                            Connect with a trusted agent to secure the best deal, faster.
                        </span>
                    </span>
                </span>
                <span className="shrink-0 inline-flex items-center justify-center bg-[#D62029] group-hover:bg-white group-hover:text-zinc-900 text-white px-6 py-3 rounded-full text-sm transition-colors duration-300">
                    List Your Property
                </span>
            </motion.button>

            <AnimatePresence>{open && <SellRentModal onClose={() => setOpen(false)} />}</AnimatePresence>
        </>
    );
}

function SellRentModal({ onClose }: { onClose: () => void }) {
    const [purpose, setPurpose] = useState<Purpose>("Sell");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState<Category>("Residential");
    const [propertyType, setPropertyType] = useState("");
    const [rooms, setRooms] = useState("");
    const [furnishing, setFurnishing] = useState<YesNo>("No");
    const [price, setPrice] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [submitted, setSubmitted] = useState(false);

    const types = category === "Residential" ? RESIDENTIAL_TYPES : COMMERCIAL_TYPES;

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    const handleCategory = (next: Category) => {
        setCategory(next);
        setPropertyType("");
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // No backend yet — just capture the details locally for now
        setSubmitted(true);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-start md:items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={onClose}
        >
            <motion.div
                className="relative w-full max-w-2xl my-8 bg-white rounded-2xl shadow-2xl text-zinc-900"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
                <div className="flex items-center justify-between px-6 md:px-8 pt-6 pb-4 border-b border-zinc-100">
                    <div>
                        <h3 className="text-lg md:text-xl">List Your Property</h3>
                        <p className="text-xs text-zinc-500 mt-1">Tell us about your property and we&apos;ll be in touch.</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="text-zinc-400 hover:text-zinc-900 transition-colors text-2xl leading-none cursor-pointer"
                    >
                        &times;
                    </button>
                </div>

                {submitted ? (
                    <div className="px-6 md:px-8 py-14 flex flex-col items-center text-center gap-3">
                        <span className="text-4xl">&#10003;</span>
                        <h4 className="text-xl">Thank you!</h4>
                        <p className="text-sm text-zinc-500 max-w-sm">
                            Your property details have been received. A trusted agent will reach out to you shortly.
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="mt-4 bg-[#D62029] hover:bg-zinc-900 text-white px-6 py-2.5 rounded-full text-sm transition-colors cursor-pointer"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="px-6 md:px-8 py-6 flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <span className={labelClass}>I&apos;m looking to</span>
                            <div className="grid grid-cols-2 gap-2">
                                {(["Sell", "Rent"] as Purpose[]).map((p) => (
                                    <button
                                        type="button"
                                        key={p}
                                        onClick={() => setPurpose(p)}
                                        className={`rounded-md border px-3 py-2 text-sm transition-colors cursor-pointer ${
                                            purpose === p
                                                ? "border-[#D62029] bg-[#D62029] text-white"
                                                : "border-zinc-300 text-zinc-700 hover:border-zinc-500"
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className={labelClass} htmlFor="sr-location">Give us location</label>
                            <input
                                id="sr-location"
                                type="text"
                                required
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="e.g. Borrowdale, Harare"
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className={labelClass}>Property Category &amp; Type</span>
                            <div className="grid grid-cols-2 gap-2">
                                {(["Residential", "Commercial"] as Category[]).map((c) => (
                                    <button
                                        type="button"
                                        key={c}
                                        onClick={() => handleCategory(c)}
                                        className={`rounded-md border px-3 py-2 text-sm transition-colors cursor-pointer ${
                                            category === c
                                                ? "border-zinc-900 bg-zinc-900 text-white"
                                                : "border-zinc-300 text-zinc-700 hover:border-zinc-500"
                                        }`}
                                    >
                                        {c}
                                    </button>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {types.map((t) => (
                                    <button
                                        type="button"
                                        key={t}
                                        onClick={() => setPropertyType(t)}
                                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                                            propertyType === t
                                                ? "border-zinc-900 bg-zinc-900 text-white"
                                                : "border-zinc-300 text-zinc-600 hover:border-zinc-500"
                                        }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label className={labelClass} htmlFor="sr-rooms">Number of Rooms</label>
                                <input
                                    id="sr-rooms"
                                    type="number"
                                    min={0}
                                    value={rooms}
                                    onChange={(e) => setRooms(e.target.value)}
                                    placeholder="e.g. 4"
                                    className={inputClass}
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <span className={labelClass}>Furnishing</span>
                                <div className="grid grid-cols-2 gap-2">
                                    {(["Yes", "No"] as YesNo[]).map((f) => (
                                        <button
                                            type="button"
                                            key={f}
                                            onClick={() => setFurnishing(f)}
                                            className={`rounded-md border px-3 py-2 text-sm transition-colors cursor-pointer ${
                                                furnishing === f
                                                    ? "border-zinc-900 bg-zinc-900 text-white"
                                                    : "border-zinc-300 text-zinc-700 hover:border-zinc-500"
                                            }`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className={labelClass} htmlFor="sr-price">
                                {purpose === "Rent" ? "Expected Rent (per month)" : "Expected Price"}
                            </label>
                            <input
                                id="sr-price"
                                type="number"
                                min={0}
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder={purpose === "Rent" ? "e.g. 1500" : "e.g. 250000"}
                                className={inputClass}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label className={labelClass} htmlFor="sr-name">Name</label>
                                <input
                                    id="sr-name"
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your full name"
                                    className={inputClass}
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className={labelClass} htmlFor="sr-email">Email</label>
                                <input
                                    id="sr-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className={labelClass} htmlFor="sr-phone">Phone Number</label>
                            <input
                                id="sr-phone"
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+263 ..."
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className={labelClass} htmlFor="sr-photos">Pictures</label>
                            <input
                                id="sr-photos"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                                className="block w-full text-xs text-zinc-600 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-900 file:px-3 file:py-2 file:text-xs file:text-white hover:file:bg-zinc-700 cursor-pointer"
                            />
                            {files.length > 0 && (
                                <p className="text-xs text-zinc-500">{files.length} image(s) selected</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="mt-1 bg-[#D62029] hover:bg-zinc-900 text-white px-7 py-3 rounded-full text-sm transition-colors cursor-pointer"
                        >
                            Submit
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
}

// Placeholder QR code graphic — replace with a real QR image when available.
function DummyQrCode({ className = "" }: { className?: string }) {
    const size = 25;
    const finderOrigins = [
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
    ];

    const isFinderArea = (x: number, y: number) =>
        (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);

    // Deterministic pseudo-random modules so the pattern is stable across renders.
    let seed = 42;
    const nextRandom = () => {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        return seed / 0x7fffffff;
    };

    const modules: ReactNode[] = [];
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (isFinderArea(x, y)) continue;
            if (nextRandom() > 0.5) {
                modules.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />);
            }
        }
    }

    return (
        <svg
            viewBox={`0 0 ${size} ${size}`}
            className={className}
            fill="currentColor"
            shapeRendering="crispEdges"
            aria-hidden="true"
        >
            {finderOrigins.map(([fx, fy]) => (
                <g key={`${fx}-${fy}`}>
                    <rect x={fx} y={fy} width={7} height={7} />
                    <rect x={fx + 1} y={fy + 1} width={5} height={5} fill="white" />
                    <rect x={fx + 2} y={fy + 2} width={3} height={3} />
                </g>
            ))}
            {modules}
        </svg>
    );
}
