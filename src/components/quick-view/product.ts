export type ProductColor = {
	name: string;
	label: string;
	swatchClass: string;
	hoverClass: string;
};

export const colors = [
	{
		name: "Carbon Black",
		label: "Color Negro Carbón",
		swatchClass: "bg-zinc-950",
		hoverClass: "",
	},
	{
		name: "Cyber Olive",
		label: "Color Cyber Olive",
		swatchClass: "bg-zinc-700",
		hoverClass: "hover:border-zinc-500",
	},
	{
		name: "Stealth Titanium",
		label: "Color Stealth Titanium",
		swatchClass: "bg-zinc-500",
		hoverClass: "hover:border-zinc-400",
	},
] as const satisfies readonly ProductColor[];

export const sizes = ["S", "M", "L", "XL"] as const;

export type ProductSize = (typeof sizes)[number];

export const defaultColor = "Carbon Black";
export const defaultSize = "M" satisfies ProductSize;
