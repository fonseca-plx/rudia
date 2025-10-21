import { BarraPesquisa } from "../../common/BarraPesquisa/BarraPesquisa";
import { Logo } from "../../common/Logo/Logo";
import { ActiveLink } from "../../common/ActiveLink/ActiveLink";
import { ImagemUsuario } from "../../common/ImagemUsuario/ImagemUsuario";

export default function Header() {
	return (
		<header className="flex items-center max-w-[960px] m-auto mt-2 py-5 px-5 gap-7 shadow-lg rounded-3xl space-x-7">
			{/* Bloco esquerdo */}
			<div className="flex">
				<Logo />
			</div>

			{/* Barra de pesquisa */}
			<div className="flex">
				<BarraPesquisa />
			</div>

			{/* Nav */}
			<nav className="flex items-center gap-5">
				<ActiveLink href="/roteiro">Criar Roteiro</ActiveLink>
				<ActiveLink href="#">Descobrir</ActiveLink>
				<ActiveLink href="#">Comunidade</ActiveLink>
			</nav>

			{/* Usuário */}
			<div className="flex-1 flex justify-end">
				<ImagemUsuario />
			</div>
		</header>
	);
}
