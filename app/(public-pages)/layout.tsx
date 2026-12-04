import React from 'react';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import LenisScroll from '@/components/lenis-scroll';

export const metadata = {
    title: 'Ark Properties | Management | Valuation | Sales | Consultancy',
    description: 'Ark Properties delivers expert property management, valuation, sales, and consultancy services to help you buy, sell, rent, and invest with confidence.',
    appleWebApp: {
        title: 'Ark Properties',
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <LenisScroll />
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
