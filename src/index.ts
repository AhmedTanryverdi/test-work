import "../index.scss";
import { initMain } from "./feature/main/main";
import { initTopBar } from "./feature/top-bar/top-bar";
import { PRODUCTCARDS } from "../public/utils/contstants";
import { store } from "./shared/store/store";

document.addEventListener("DOMContentLoaded", function () {
	try {
		initTopBar();

		const renderCards = () => {
			const { filter, searchQuery } = store.getState();

			const filteredCards = PRODUCTCARDS.filter((item) => {
				const matchesFilter = filter === "All" || item.type === filter;

				const matchesSearch =
					!searchQuery ||
					item.type.toLowerCase().includes(searchQuery.toLowerCase());

				return matchesFilter && matchesSearch;
			});
			initMain(filteredCards);
		};
		renderCards();
		store.subscribe(() => {
			renderCards();
		});
	} catch (error) {
		console.log(error);
	}
});
