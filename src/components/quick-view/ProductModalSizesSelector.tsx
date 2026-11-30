import { useState } from "react";
import { defaultSize, sizes } from "./product";

export default function ProductModalSizesSelector() {
	const [selectedSize, setSelectedSize] = useState(defaultSize);

	return (
		<div className="space-y-2">
			<div className="flex justify-between text-xs">
				<span className="font-semibold text-zinc-300 uppercase tracking-wider">
					Talla (Unisex)
				</span>
				<button
					type="button"
					className="text-zinc-500 hover:text-zinc-300 underline underline-offset-2 cursor-pointer"
				>
					Guía de tallas
				</button>
			</div>
			<div
				className="grid grid-cols-4 gap-2"
				role="radiogroup"
				aria-label="Selecciona una talla"
			>
				{sizes.map((size) => {
					const selected = size === selectedSize;

					return (
						<button
							key={size}
							type="button"
							className={[
								"cursor-pointer py-2.5 rounded-xl border text-xs font-mono font-bold transition active:scale-95",
								selected
									? "border-lime-400 bg-lime-400/10 text-lime-400 shadow-sm"
									: "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100",
							].join(" ")}
							aria-checked={selected}
							onClick={() => setSelectedSize(size)}
						>
							{size}
						</button>
					);
				})}
			</div>
		</div>
	);
}
