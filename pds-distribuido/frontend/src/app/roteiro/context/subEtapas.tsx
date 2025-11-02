
import { BusFront, Bed, Drama, ForkKnife } from "lucide-react";
import { SubEtapaType } from "@/app/roteiro/context/types";

export const subEtapas: SubEtapaType[] = [
  { nome: "Hospedagem", icone: <Bed className="w-4 h-4" />, cor: "#D7D5F0", corCheck: "#A9A5E0" },
  { nome: "Lazer", icone: <Drama className="w-4 h-4" />, cor: "#FFF5CC", corCheck: "#FFE066" },
  { nome: "Alimentação", icone: <ForkKnife className="w-4 h-4" />, cor: "#FBD7B6", corCheck: "#F5A76C" },
  { nome: "Transporte", icone: <BusFront className="w-4 h-4" />, cor: "#D8F3DF", corCheck: "#9EE1B3" },
];
