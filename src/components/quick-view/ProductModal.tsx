import { useEffect, type MouseEvent } from "react";
import ProductModalColorsSelector from "./ProductModalColorsSelector";
import ProductModalFooter from "./ProductModalFooter";
import ProductModalHeader from "./ProductModalHeader";
import ProductModalImage from "./ProductModalImage";
import ProductModalSizesSelector from "./ProductModalSizesSelector";
import ProductModalSpecifications from "./ProductModalSpecifications";
import ProductModalTitleAndPrices from "./ProductModalTitleAndPrices";
import { quickViewStore, useQuickViewOpen } from "./quick-view-store";

export default function ProductModal() {
	const isOpen = useQuickViewOpen();

	useEffect(() => {
		if (!isOpen) return;

		function onKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") quickViewStore.close();
		}

		document.body.classList.add("overflow-hidden");
		document.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.classList.remove("overflow-hidden");
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen]);

	function handleBackdropClick(event: MouseEvent<HTMLElement>) {
		if (event.target === event.currentTarget) quickViewStore.close();
	}

	return (
		<aside
			id="quick-view-modal"
			className={[
				"fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-zinc-950/80 backdrop-blur-md transition-all duration-300 ease-out",
				isOpen
					? "opacity-100 pointer-events-auto"
					: "opacity-0 pointer-events-none",
			].join(" ")}
			role="dialog"
			aria-modal="true"
			aria-labelledby="modal-product-title"
			onClick={handleBackdropClick}
		>
			<div
				id="modal-content"
				className={[
					"w-full max-w-md bg-zinc-900 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 ease-out flex flex-col max-h-[92vh]",
					isOpen ? "translate-y-0" : "translate-y-8",
				].join(" ")}
			>
				<ProductModalHeader />
				<div className="overflow-y-auto p-5 space-y-5">
					<ProductModalImage />
					<ProductModalTitleAndPrices />
					<ProductModalColorsSelector />
					<ProductModalSizesSelector />
					<ProductModalSpecifications />
				</div>
				<ProductModalFooter />
			</div>
		</aside>
	);
}
