export interface ProductCardType {
	imageUrl: string;
	title: string;
	price: string;
	nameTeacher: string;
	type: string;
	typeColor: string;
}

export type State = {
	filter: string;
	searchQuery: string;
};

export type ObserverCallback = (state: State) => void;
