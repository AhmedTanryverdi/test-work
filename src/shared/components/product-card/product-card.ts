import { ProductCardType } from "../../types/types";
import productCardTemplate from "./product-card.html";
import "./product-card.scss";

export function initProductCard(productCardData: ProductCardType) {
	const imgPath =
		require(`@/public/assets/images/${productCardData.imageUrl}.png`).default;

	const cardTemplate = productCardTemplate
		.replace("{{imageUrl}}", imgPath)
		.replace("{{type}}", productCardData.type)
		.replace("{{typeColor}}", productCardData.typeColor)
		.replace("{{title}}", productCardData.title)
		.replace("{{price}}", productCardData.price)
		.replace("{{nameTeacher}}", productCardData.nameTeacher);
	return cardTemplate;
}
