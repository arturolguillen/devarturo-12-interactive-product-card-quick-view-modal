import { quickViewStore } from "./quick-view-store";

export default function ProductCardQuickViewButton() {
	return (
		<div className="absolute inset-x-4 bottom-4 z-10 flex justify-center">
			<button
				id="open-modal-btn"
				type="button"
				className="w-full py-3.5 px-4 bg-zinc-900/90 hover:bg-lime-400 text-zinc-100 hover:text-zinc-950 text-xs sm:text-sm font-bold tracking-widest uppercase rounded-2xl border border-zinc-700/80 hover:border-lime-300 backdrop-blur-md shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn active:scale-95 cursor-pointer"
				onClick={() => quickViewStore.open()}
			>
				<svg
					className="w-4 h-4 stroke-current stroke-2 fill-none transition-transform group-hover/btn:scale-110"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
					/>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
					/>
				</svg>
				<span>Vista Rápida</span>
			</button>
		</div>
	);
}
