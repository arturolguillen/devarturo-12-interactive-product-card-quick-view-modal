import { useState } from "react";
import { colors, defaultColor } from "./product";

export default function ProductModalColorsSelector() {
	const [selectedColor, setSelectedColor] = useState(defaultColor);

	return (
		<div className="space-y-2">
			<div className="flex justify-between text-xs">
				<span className="font-semibold text-zinc-300 uppercase tracking-wider">
					Color
				</span>
				<span id="selected-color-name" className="font-mono text-lime-400">
					{selectedColor}
				</span>
			</div>
			<div
				className="flex items-center gap-3"
				role="radiogroup"
				aria-label="Selecciona un color"
			>
				{colors.map((color) => {
					const selected = color.name === selectedColor;

					return (
						<button
							key={color.name}
							type="button"
							className={[
								"cursor-pointer w-9 h-9 rounded-full border-2 flex items-center justify-center transition active:scale-95",
								color.swatchClass,
								color.hoverClass,
								selected
									? "border-lime-400 ring-2 ring-lime-400/30"
									: "border-transparent",
							]
								.filter(Boolean)
								.join(" ")}
							aria-label={color.label}
							aria-checked={selected}
							onClick={() => setSelectedColor(color.name)}
						/>
					);
				})}
			</div>
		</div>
	);
}
