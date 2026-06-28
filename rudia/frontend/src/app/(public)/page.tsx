"use client";

import Header from "@/components/layout/Header";

import Hero from "@/components/home/Hero";
import BannerADoRudia from "@/components/home/BannerADoRudia";
import { SessaoDeCards } from "@/components/common/SessaoDeCards";
import ViagensEmDestaque from "@/components/home/ViagensEmDestaque/ViagensEmDestaque";
import DepoimentosRudia from "@/components/home/DepoimentosRudia/DepoimentosRudia";
import { Footer } from "@/components/layout/Footer";
import ComoFunciona from "@/components/home/ComoFunciona/ComoFunciona";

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
