import { ObserverCallback, State } from "../types/types";

class Store {
	private state: State = {
		filter: "All",
		searchQuery: "",
	};
	private observers: ObserverCallback[] = [];

	subscribe(callback: ObserverCallback): () => void {
		this.observers.push(callback);

		return () => {
			this.observers = this.observers.filter((cb) => cb !== callback);
		};
	}

	getState(): State {
		return { ...this.state };
	}

	setState(newState: Partial<State>): void {
		this.state = { ...this.state, ...newState };
		this.notifyObservers();
	}

	private notifyObservers(): void {
		this.observers.forEach((callback) => callback(this.state));
	}
}

export const store = new Store();
