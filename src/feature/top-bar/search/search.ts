import { store } from "../../../shared/store/store";

export function initSearch() {
	const searchInput = document.getElementById("search") as HTMLInputElement;

	if (!searchInput) return;

	searchInput.addEventListener("input", (e) => {
		const value = (e.target as HTMLInputElement).value;
		store.setState({ searchQuery: value });
	});

	const state = store.getState();
	searchInput.value = state.searchQuery;
}
