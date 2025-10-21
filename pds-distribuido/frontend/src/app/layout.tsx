import Header from "@/components/layout/Header/Header";
import FiltrosDeServico from "@/components/common/FiltrosDeServico/FiltrosDeServico";
import "./globals.css";

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body>
				<Header />
				{children}
				<FiltrosDeServico />
			</body>
		</html>
	);
}
