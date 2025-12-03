import { initProductCard } from "../../shared/components/product-card/product-card";
import { ProductCardType } from "../../shared/types/types";
import "./main.scss";

export function initMain(cardData: ProductCardType[]) {
	const mainElement = document.querySelector(".main");
	const mainElementContent = mainElement?.querySelector(".content");
	if (!mainElementContent) return;

	mainElementContent.innerHTML = "";
	cardData.forEach((item: ProductCardType) => {
		const card = initProductCard(item);
		const range = document.createRange();
		const fragment = range.createContextualFragment(card);
		mainElementContent?.append(fragment);
	});
}
