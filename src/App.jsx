import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import OrdersList from "./pages/OrdersList";
import OrderDetails from "./pages/OrderDetails";
export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/boutique" element={<Shop />} />
                <Route path="/produit/:id" element={<ProductDetails />} />
                <Route path="/favoris" element={<Wishlist />} />
                <Route path="/panier" element={<Cart />} />
                <Route path="/commandes" element={<OrdersList />} />
                <Route path="/commande/:id" element={<OrderDetails />} />
            </Routes>
        </BrowserRouter>
    );
}
