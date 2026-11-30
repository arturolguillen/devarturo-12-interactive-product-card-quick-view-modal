import { useEffect, useRef, useState } from "react";
import { quickViewStore } from "./quick-view-store";

const ADDED_LABEL = "¡Añadido!";
const DEFAULT_LABEL = "Añadir al Carrito";

export default function ProductModalFooter() {
	const [added, setAdded] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
		};
	}, []);

	function handleAddToCart() {
		if (added) return;

		setAdded(true);
		timeoutRef.current = setTimeout(() => {
			timeoutRef.current = null;
			setAdded(false);
			quickViewStore.close();
		}, 800);
	}

	return (
		<div className="p-4 border-t border-zinc-800 bg-zinc-950/50 flex items-center gap-3">
			<button
				id="add-to-cart-btn"
				type="button"
				className={[
					"w-full py-4 px-6 text-zinc-950 font-display font-extrabold text-sm uppercase tracking-wider rounded-2xl shadow-lg shadow-lime-400/10 transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer",
					added ? "bg-zinc-100" : "bg-lime-400 hover:bg-lime-300",
				].join(" ")}
				onClick={handleAddToCart}
			>
				<svg
					className="w-4 h-4 stroke-zinc-950 stroke-2 fill-none"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.669 0-1.189-.578-1.119-1.243l1.263-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
					/>
				</svg>
				<span id="btn-cart-text">{added ? ADDED_LABEL : DEFAULT_LABEL}</span>
			</button>
		</div>
	);
}
