"use client";

import { BannerADoRudia } from "@/components/Home/BannerADoRudia";
import { Hero } from "@/components/Home/Hero";
import TestimonialsSection from "@/components/Home/Testimonials/TestimonialsSection";
import { SessaoDeCards } from "@/components/common/RoteirosDaComunidade";
import { FooterRudia } from "@/components/layout/FooterRudia";

export default function Home() {
	return (
		<>
			<Hero />
			<SessaoDeCards titulo="Roteiros da Comunidade" />
			<BannerADoRudia />
			<SessaoDeCards titulo="Lugares mais famosos" />
			<TestimonialsSection />
			<FooterRudia />
		</>
	);
}
