import { BarraPesquisa } from "../../common/BarraPesquisa/BarraPesquisa";
import { Logo } from "../../common/Logo/Logo";
import { ActiveLink } from "../../common/ActiveLink/ActiveLink";
import { ImagemUsuario } from "../../common/ImagemUsuario/ImagemUsuario";

export default function Header() {
	return (
		<header className="flex items-center p-1 mt-2 px-5">
			{/* Bloco esquerdo */}
			<div className="flex-1">
				<Logo />
			</div>

			{/* Barra de pesquisa */}
			<div className="flex-1 flex justify-center">
				<BarraPesquisa />
			</div>

			{/* Nav */}
			<nav className="flex-1 flex justify-center gap-4">
				<ActiveLink href="/roteiro">Criar Roteiro</ActiveLink>
				<ActiveLink href="/descobrir">Descobrir</ActiveLink>
				<ActiveLink href="/comunidade">Comunidade</ActiveLink>
			</nav>

			{/* Usuário */}
			<div className="flex-1 flex justify-end">
				<ImagemUsuario />
			</div>
		</header>
	);
}
