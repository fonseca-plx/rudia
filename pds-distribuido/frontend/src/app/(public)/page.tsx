'use client';

import { BannerADoRudia } from '@/components/home/BannerADoRudia';
import { Hero } from '@/components/home/Hero';
import TestimonialsSection from '@/components/home/Testimonials/TestimonialsSection';
import { SessaoDeCards } from '@/components/common/RoteirosDaComunidade';
import { FooterRudia } from '@/components/layout/FooterRudia';
import Header from '@/components/layout/Header/Header';

export default function Home() {
    return (
        <>
            <Header />
            <Hero />
            <SessaoDeCards titulo="Roteiros da Comunidade" />
            <BannerADoRudia />
            <SessaoDeCards titulo="Lugares mais famosos" />
            <TestimonialsSection />
            <FooterRudia />
        </>
    );
}
