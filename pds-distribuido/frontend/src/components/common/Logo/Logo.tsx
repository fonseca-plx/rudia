import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
	return (
		<Link href="/">
			<Image
				src="/logo_rudia.png"
				alt="Logo do Rudiá"
				width={112}
				height={30}
				priority
			/>
		</Link>
	);
};
