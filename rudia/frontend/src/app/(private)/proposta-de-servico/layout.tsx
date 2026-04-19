"use client";

import Header from "@/components/layout/Header";

export default function PropostaDeServicoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
