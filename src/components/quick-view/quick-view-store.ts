import { useSyncExternalStore } from "react";

type Listener = () => void;

let isOpen = false;
const listeners = new Set<Listener>();

function emit() {
	for (const listener of listeners) listener();
}

export const quickViewStore = {
	subscribe(listener: Listener) {
		listeners.add(listener);
		return () => {
			listeners.delete(listener);
		};
	},
	getSnapshot() {
		return isOpen;
	},
	getServerSnapshot() {
		return false;
	},
	open() {
		if (isOpen) return;
		isOpen = true;
		emit();
	},
	close() {
		if (!isOpen) return;
		isOpen = false;
		emit();
	},
};

export function useQuickViewOpen() {
	return useSyncExternalStore(
		quickViewStore.subscribe,
		quickViewStore.getSnapshot,
		quickViewStore.getServerSnapshot,
	);
}
