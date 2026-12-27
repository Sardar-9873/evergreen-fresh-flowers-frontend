import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {
        addToCart: (state, action) => {
            const payload = action.payload;
            const product = payload.product || payload;

            const productId = String(product._id || product.id);

            if (!productId || productId === 'undefined') return;

            const quantity = Math.min(
                99,
                Math.max(1, Math.floor(Number(payload.quantity) || 1))
            );

            const existingItem = state.items.find(
                (item) => item.id === productId
            );

            if (existingItem) {
                existingItem.quantity = Math.min(
                    99,
                    existingItem.quantity + quantity
                );
            } else {
                state.items.push({
                    id: productId,
                    sku: product.sku,
                    name: product.name,
                    slug: product.slug,
                    image: product.image,
                    price: product.price,
                    unit: product.unit,
                    quantity,
                });
            }
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },

        increaseQuantity: (state, action) => {
            const item = state.items.find(
                (item) => item.id === action.payload
            );

            if (item && item.quantity < 99) {
                item.quantity += 1;
            }
        },

        decreaseQuantity: (state, action) => {
            const item = state.items.find(
                (item) => item.id === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },

        clearCart: (state) => {
            state.items = [];
        },

        setCart: (state, action) => {
            state.items = action.payload;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    setCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartItemCount = (state) =>
    state.cart.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

export const selectCartSubtotal = (state) =>
    state.cart.items.reduce(
        (total, item) =>
            total + Number(item.price || 0) * item.quantity,
        0
    );

export default cartSlice.reducer;
