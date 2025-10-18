import Header from "@/components/layout/Header/Header";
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
			</body>
		</html>
	);
}
