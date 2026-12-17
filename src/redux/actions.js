export const ADD_TO_CART = 'cart/ADD_TO_CART';
export const REMOVE_FROM_CART = 'cart/REMOVE_FROM_CART';
export const INCREMENT_QUANTITY = 'cart/INCREMENT_QUANTITY';
export const DECREMENT_QUANTITY = 'cart/DECREMENT_QUANTITY';
export const CLEAR_CART = 'cart/CLEAR_CART';

export const addToCart = (item, size) => ({
    type: ADD_TO_CART,
    payload: {
        id: item.id,
        name: item.name,
        brand: item.brand,
        color: item.color,
        price: Number(item.price),
        image: item.image,
        size: size || item.size || '42',
    },
});

export const removeFromCart = (id, size) => ({
    type: REMOVE_FROM_CART,
    payload: { id, size },
});

export const incrementQuantity = (id, size) => ({
    type: INCREMENT_QUANTITY,
    payload: { id, size },
});

export const decrementQuantity = (id, size) => ({
    type: DECREMENT_QUANTITY,
    payload: { id, size },
});

export const clearCart = () => ({
    type: CLEAR_CART,
});
