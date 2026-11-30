export default function ProductModalTitleAndPrices() {
	return (
		<div>
			<div className="flex justify-between items-baseline mb-1">
				<h3
					id="modal-product-title"
					className="font-display text-2xl font-bold tracking-tight text-zinc-100"
				>
					GORE-SHELL PARKA 01
				</h3>
			</div>
			<div className="flex items-center gap-3">
				<span className="text-xl font-bold font-mono text-zinc-100">$340.00</span>
				<span className="text-xs font-mono text-zinc-500 line-through">$420.00</span>
				<span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-lime-400/10 text-lime-400 border border-lime-400/20">
					-19% OFF
				</span>
			</div>
		</div>
	);
}
