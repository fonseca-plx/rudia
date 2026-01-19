import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
// import { X } from "lucide-react";

export default function TagsForm() {
  return (
    <div className="space-y-4 text-center">
      <Label className="text-lg font-semibold block">Tags</Label>
      <Input placeholder="Selecione Tags que representem seu negócio" />
      {/* Tags selecionadas */}
      {/*
      <div className="flex flex-wrap gap-2 justify-center">
        {["Praia", "Lazer", "Gastronomia", "Família", "Natureza"].map(
          (tag) => (
            <span
              key={tag}
              className="bg-zinc-800 text-white px-3 py-1 rounded-xl flex items-center gap-2 text-xs"
            >
              {tag} {" "}
              <X className="w-3 h-3 cursor-pointer hover:text-red-400 transition-colors" />
            </span>
          ),
        )}
      </div>
      */}
    </div>
  );
}
