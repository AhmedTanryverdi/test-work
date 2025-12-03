import { store } from "../../../shared/store/store";

export function initNav(rootElement: HTMLElement) {
	const filterList = rootElement.querySelector(".top-bar__filters-list");

	function setActiveFilter(clikedItem: HTMLElement) {
		if (!filterList) return;

		Array.from(
			filterList?.querySelectorAll(".top-bar__filters-list-item")
		).forEach((item) => {
			item.classList.remove("top-bar__filters-list-item_active");
		});

		clikedItem.classList.add("top-bar__filters-list-item_active");

		const filterValue = clikedItem.textContent?.trim() || "All";
		store.setState({ filter: filterValue });
	}

	filterList?.addEventListener("click", (event) => {
		const target = event.target as HTMLElement;

		if (target.classList.contains("top-bar__filters-list-item")) {
			setActiveFilter(target);
		}
	});
}
