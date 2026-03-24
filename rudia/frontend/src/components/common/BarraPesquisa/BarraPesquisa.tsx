import React from "react";

export const BarraPesquisa = ({ className }: any) => {
	return (
		<div className={`w-full max-w-[263px] mx-auto ${className}`}>
			<div className="relative">
				{/* Input */}
				<input
					type="text"
					placeholder="Pesquise em todo o site"
					className="w-full h-[35px] border border-black rounded-full px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-black"
				/>
				{/* Ícone de lupa */}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					strokeWidth={2}
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
			</div>
		</div>
	);
};
