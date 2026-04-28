import React from "react";
import { Label } from "@/components/ui/label";
import { TagDTO } from "@/schemas/categoria-tag.schema";

interface TagsFormProps {
  tagsDisponiveis: TagDTO[];
  carregando: boolean;
  value: number[];
  onChange: (tags: number[]) => void;
}

export default function TagsForm({
  tagsDisponiveis,
  carregando,
  value,
  onChange,
}: TagsFormProps) {
  const toggleTag = (tagId: number) => {
    if (value.includes(tagId)) {
      onChange(value.filter((id) => id !== tagId));
      return;
    }

    onChange([...value, tagId]);
  };

  const nomePorId = new Map(tagsDisponiveis.map((tag) => [tag.id, tag.nome]));

  return (
    <div className="space-y-4 text-center">
      <Label className="text-lg font-semibold block">Tags</Label>

      {carregando && (
        <p className="text-xs text-gray-500">Carregando tags da categoria...</p>
      )}

      {!carregando && tagsDisponiveis.length === 0 && (
        <p className="text-xs text-gray-500">
          Selecione uma categoria com tags disponiveis.
        </p>
      )}

      {!carregando && tagsDisponiveis.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          {tagsDisponiveis.map((tag) => (
            <button
              key={tag.id}
              type="button"
              onClick={() => toggleTag(tag.id)}
              className={`px-3 py-1 rounded-xl border text-xs transition-colors cursor-pointer ${
                value.includes(tag.id)
                  ? "bg-zinc-800 text-white border-zinc-800"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {tag.nome}
            </button>
          ))}
        </div>
      )}

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          {value.map((tagId) => (
            <span
              key={tagId}
              className="bg-zinc-800 text-white px-3 py-1 rounded-xl flex items-center gap-2 text-xs"
            >
              {nomePorId.get(tagId) ?? `#${tagId}`}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
