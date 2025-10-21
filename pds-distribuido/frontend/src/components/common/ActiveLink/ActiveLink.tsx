"use client";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";

type ActiveLinkProps = {
	children: React.ReactNode;
} & LinkProps;

export const ActiveLink = ({ children, href, ...rest }: ActiveLinkProps) => {
	const pathname = usePathname();
	const isCurrentPath =
		pathname === href ||
		pathname === rest.as ||
		pathname?.startsWith(String(rest.as));

	const cn = (...classes: any[]) => twMerge(clsx(classes));

	return (
		<Link
			href={href}
			className={cn(
				"text-sm font-medium transition-colors hover:text-orange-500",
				isCurrentPath ? "text-orange-500 font-bold" : "text-muted-foreground"
			)}
		>
			{children}
		</Link>
	);
};
