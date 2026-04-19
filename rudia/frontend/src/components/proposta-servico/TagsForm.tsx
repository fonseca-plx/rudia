import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
// import { X } from "lucide-react";

interface TagsFormProps {
  value: number[];
  onChange: (tags: number[]) => void;
}

export default function TagsForm({ value, onChange }: TagsFormProps) {
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value
      .split(",")
      .map((t) => Number(t.trim()))
      .filter((tag) => Number.isFinite(tag) && tag > 0);
    onChange(tags);
  };
  return (
    <div className="space-y-4 text-center">
      <Label className="text-lg font-semibold block">Tags</Label>
      <Input
        placeholder="Digite IDs de tags separados por virgula"
        value={value.join(", ")}
        onChange={handleInput}
      />
      {/* Tags selecionadas */}
      <div className="flex flex-wrap gap-2 justify-center mt-2">
        {value.map((tagId) => (
          <span
            key={tagId}
            className="bg-zinc-800 text-white px-3 py-1 rounded-xl flex items-center gap-2 text-xs"
          >
            #{tagId}
          </span>
        ))}
      </div>
    </div>
  );
}
