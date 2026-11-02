import { BriefcaseBusinessIcon, User2 } from "lucide-react";
import type { ReactNode } from "react";
import type { UsuarioTypeDTO } from "@/schemas/autenticacao.schema";

interface ImagemUsuarioProps {
	username: string;
	tipoUsuario: UsuarioTypeDTO;
	fotoPerfil?: string | null;
	type: "SMALL" | "LARGE";
}

export const ImagemUsuario = ({
	username,
	tipoUsuario,
	fotoPerfil,
	type,
}: ImagemUsuarioProps) => {
	const size = type === "SMALL" ? "size-8" : "size-16";

	const AvatarDefault: Record<UsuarioTypeDTO, ReactNode> = {
		RUDIERO: <User2 className={`${size} text-amber-600`} />,
		PARCEIRO: <BriefcaseBusinessIcon className={`${size} text-amber-600`} />,
		ADMINISTRADOR: <User2 className={`${size} text-amber-600`} />,
		MODERADOR: <User2 className={`${size} text-amber-600`} />,
	};

	if (!fotoPerfil)
		return (
			<div className="bg-white flex items-center justify-center size-full ring-2 ring-amber-600 rounded-full">
				{AvatarDefault[tipoUsuario]}
			</div>
		);

	return (
		<img
			src={fotoPerfil}
			alt={`Foto de perfil de @${username}`}
			className="w-full h-full rounded-full object-cover ring-2 ring-amber-600"
		/>
	);
};
