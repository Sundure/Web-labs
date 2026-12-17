import { combineReducers } from 'redux';
import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    INCREMENT_QUANTITY,
    DECREMENT_QUANTITY,
    CLEAR_CART,
} from './actions';

const initialCartState = {
    items: [],
};

const isSameCartItem = (entry, id, size) =>
    String(entry.id) === String(id) && String(entry.size) === String(size);

export const cartReducer = (state = initialCartState, action) => {
    switch (action.type) {
        case ADD_TO_CART: {
            const { id, size } = action.payload;
            const existingIndex = state.items.findIndex((entry) =>
                isSameCartItem(entry, id, size)
            );

            if (existingIndex !== -1) {
                return {
                    ...state,
                    items: state.items.map((entry, idx) =>
                        idx === existingIndex
                            ? { ...entry, quantity: entry.quantity + 1 }
                            : entry
                    ),
                };
            }

            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
            };
        }

        case INCREMENT_QUANTITY: {
            const { id, size } = action.payload;
            return {
                ...state,
                items: state.items.map((entry) =>
                    isSameCartItem(entry, id, size)
                        ? { ...entry, quantity: entry.quantity + 1 }
                        : entry
                ),
            };
        }

        case DECREMENT_QUANTITY: {
            const { id, size } = action.payload;
            return {
                ...state,
                items: state.items
                    .map((entry) =>
                        isSameCartItem(entry, id, size)
                            ? { ...entry, quantity: entry.quantity - 1 }
                            : entry
                    )
                    .filter((entry) => entry.quantity > 0),
            };
        }

        case REMOVE_FROM_CART: {
            const { id, size } = action.payload;
            return {
                ...state,
                items: state.items.filter((entry) => !isSameCartItem(entry, id, size)),
            };
        }

        case CLEAR_CART:
            return {
                ...state,
                items: [],
            };

        default:
            return state;
    }
};

export const rootReducer = combineReducers({
    cart: cartReducer,
});
