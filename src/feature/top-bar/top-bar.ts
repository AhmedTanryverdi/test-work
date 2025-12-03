import { initNav } from "./nav/nav";
import { initSearch } from "./search/search";
import "./top-bar.scss";

export function initTopBar() {
	const navElement = document.querySelector(".top-bar") as HTMLElement;
	if (!navElement) return;

	initNav(navElement);
	initSearch();
}
