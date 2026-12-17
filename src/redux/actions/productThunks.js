export function fetchProducts() {
    return async function (dispatch) {
        dispatch({ type: "PRODUCTS_LOADING" });
        try {
            const res = await fetch("https://dummyjson.com/products?limit=100");
            if (!res.ok) {
                throw new Error("Erreur lors du chargement des produits");
            }
            const json = await res.json();
            dispatch({ type: "PRODUCTS_SUCCESS", payload: json.products });
        } catch (error) {
            dispatch({ type: "PRODUCTS_ERROR", payload: error.message });
        }
    };
}