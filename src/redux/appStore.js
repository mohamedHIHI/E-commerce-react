import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import productsHandler from "./reducers/products.reducer";
import cartHandler from "./reducers/cart.reducer";
import favoritesHandler from "./reducers/favorites.reducer";
import ordersHandler from "./reducers/orders.reducer";
import actionLogger from "./middleware/actionLogger";

const allReducers = combineReducers({
    products: productsHandler,
    cart: cartHandler,
    favorites: favoritesHandler,
    orders: ordersHandler
});

const appStore = createStore(allReducers, applyMiddleware(thunk, actionLogger));
export default appStore;