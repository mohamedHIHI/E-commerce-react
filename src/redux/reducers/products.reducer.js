const startState = {
    products: [],
    loading: false,
    error: ""
};

export default function productsHandler(state = startState, action) {
    switch (action.type) {
        case "PRODUCTS_LOADING":
            return { ...state, loading: true, error: "" };
        case "PRODUCTS_SUCCESS":
            return { ...state, products: action.payload, loading: false };
        case "PRODUCTS_ERROR":
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
}
