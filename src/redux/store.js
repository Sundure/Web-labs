import { legacy_createStore as createStore } from 'redux';
import { rootReducer } from './reducers';

const CART_STORAGE_KEY = 'sneakershop_cart';

const loadPersistedState = () => {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return undefined;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return { cart: { items: parsed } };
        }
    } catch {
    }
    return undefined;
};

export const store = createStore(rootReducer, loadPersistedState());

store.subscribe(() => {
    try {
        const { items } = store.getState().cart;
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
});
