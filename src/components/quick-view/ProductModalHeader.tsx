import { quickViewStore } from "./quick-view-store";

export default function ProductModalHeader() {
	return (
		<div className="p-4 pb-2 border-b border-zinc-800/80 flex items-center justify-between">
			<div className="flex items-center gap-2">
				<span className="inline-block w-2 h-2 rounded-full bg-lime-400" />
				<span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold">
					Detalle Rápido
				</span>
			</div>
			<button
				id="close-modal-btn"
				type="button"
				aria-label="Cerrar modal"
				className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition active:scale-95 cursor-pointer"
				onClick={() => quickViewStore.close()}
			>
				<svg className="w-4 h-4 stroke-current stroke-2" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>
	);
}
