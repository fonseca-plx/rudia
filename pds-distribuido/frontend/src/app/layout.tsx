import Header from "@/components/layout/Header/Header";
import FiltrosDeServico from "@/components/common/FiltrosDeServico/FiltrosDeServico";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
	weight: ['400', '500', '700'], 
  	subsets: ['latin']
})

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body className={inter.className}>
				<Header />
				{children}
				<FiltrosDeServico />
			</body>
		</html>
	);
}
