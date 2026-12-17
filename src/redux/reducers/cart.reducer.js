const startState = { items: [] };

export default function cartHandler(state = startState, action) {
    switch (action.type) {
        case "ADD_TO_CART": {
            const product = action.payload.product;
            const quantity = action.payload.quantity;
            const foundItem = state.items.find(function (item) {
                return item.id === product.id;
            });
            if (foundItem) {
                return {
                    ...state,
                    items: state.items.map(function (item) {
                        if (item.id === product.id) {
                            return { ...item, quantity: item.quantity + quantity };
                        }
                        return item;
                    })
                };
            }
            return { ...state, items: [...state.items, { ...product, quantity: quantity }] };
        }
        case "UPDATE_CART_QUANTITY":
            return {
                ...state,
                items: state.items.map(function (item) {
                    if (item.id === action.payload.id) {
                        return { ...item, quantity: Number(action.payload.quantity) };
                    }
                    return item;
                })
            };
        case "REMOVE_FROM_CART":
            return {
                ...state,
                items: state.items.filter(function (item) {
                    return item.id !== action.payload;
                })
            };
        case "CLEAR_CART":
            return { ...state, items: [] };
        default:
            return state;
    }
}
