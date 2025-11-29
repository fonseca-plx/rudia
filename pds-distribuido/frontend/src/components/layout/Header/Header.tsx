import { BarraPesquisa } from "../../common/BarraPesquisa/BarraPesquisa";
import { Logo } from "../../common/Logo/Logo";
import { ActiveLink } from "../../common/ActiveLink/ActiveLink";
import { ImagemUsuario } from "../../common/ImagemUsuario/ImagemUsuario";

export default function Header() {
	return (
		<header className="mx-4 md:mx-16 lg:mx-60 flex items-center justify-between m-auto mt-2 py-5 px-5 shadow-lg rounded-3xl">
			{/* Esquerda — Logo */}
			<div className="flex">
				<Logo />
			</div>

			{/* Centro — Pesquisa + Nav */}
			<div className="flex items-center gap-10">
				<BarraPesquisa />

				<nav className="flex items-center gap-5">
					<ActiveLink href="/roteiro">Criar Roteiro</ActiveLink>
					<ActiveLink href="#">Descobrir</ActiveLink>
					<ActiveLink href="#">Comunidade</ActiveLink>
				</nav>
			</div>

			{/* Direita — Usuário */}
			<div className="flex">
				<ImagemUsuario />
			</div>
		</header>
	);
}
