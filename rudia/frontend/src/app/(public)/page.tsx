"use client";

import { SessaoDeCards } from "@/components/common/SessaoDeCards";
import BannerADoRudia from "@/components/home/BannerADoRudia";
import ComoFunciona from "@/components/home/ComoFunciona/ComoFunciona";
import DepoimentosRudia from "@/components/home/DepoimentosRudia/DepoimentosRudia";
import Hero from "@/components/home/Hero";
import ViagensEmDestaque from "@/components/home/ViagensEmDestaque/ViagensEmDestaque";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function Home() {
	return (
		<>
			<Header />
			<Hero />
			<ViagensEmDestaque />
			<ComoFunciona />
			<SessaoDeCards titulo="Serviços mais Procurados" />
			<BannerADoRudia />
			<DepoimentosRudia />
			{/* <TestimonialsSection /> */}
			<Footer />
		</>
	);
}
