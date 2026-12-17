import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProducts } from "../redux/actions/productThunks";

export default function Shop() {
    const dispatchAction = useDispatch();
    const productList = useSelector(function (state) { return state.products.products; });
    const isLoading = useSelector(function (state) { return state.products.loading; });
    const error = useSelector(function (state) { return state.products.error; });
    const [selectedBrand, setSelectedBrand] = useState("Toutes");
    const [selectedCategory, setSelectedCategory] = useState("Toutes");
    const [sortOrder, setSortOrder] = useState("normal");

    useEffect(function () {
        if (productList.length === 0) dispatchAction(fetchProducts());
    }, [dispatchAction, productList.length]);

    function handleAddToCart(product) {
        dispatchAction({ type: "ADD_TO_CART", payload: { product: product, quantity: 1 } });
    }

    function handleAddFavorite(product) {
        dispatchAction({ type: "ADD_FAVORITE", payload: product });
    }

    let visibleProducts = productList.filter(function (product) {
        const matchesBrand = selectedBrand === "Toutes" || product.brand === selectedBrand;
        const matchesCategory = selectedCategory === "Toutes" || product.category === selectedCategory;
        return matchesBrand && matchesCategory;
    });

    if (sortOrder === "croissant") {
        visibleProducts = visibleProducts.slice().sort(function (a, b) { return a.price - b.price; });
    }
    if (sortOrder === "decroissant") {
        visibleProducts = visibleProducts.slice().sort(function (a, b) { return b.price - a.price; });
    }

    const brands = [...new Set(productList.map(function (product) { return product.brand; }).filter(Boolean))];
    const categories = [...new Set(productList.map(function (product) { return product.category; }))];

    return (
        <main className="container page-container">
            <div className="page-heading"><span className="eyebrow">TOUS NOS ARTICLES</span><h1>La boutique</h1><p>Parcourez notre sélection et trouvez votre prochain coup de cœur.</p></div>
            <div className="filter-panel"><label>Marque : </label>
            <select value={selectedBrand} onChange={function (e) { setSelectedBrand(e.target.value); }}>
                <option value="Toutes">Toutes</option>
                {brands.map(function (item) { return <option key={item} value={item}>{item}</option>; })}
            </select>
            <label> Catégorie : </label>
            <select value={selectedCategory} onChange={function (e) { setSelectedCategory(e.target.value); }}>
                <option value="Toutes">Toutes</option>
                {categories.map(function (item) { return <option key={item} value={item}>{item}</option>; })}
            </select>
            <label> Trier par prix : </label>
            <select value={sortOrder} onChange={function (e) { setSortOrder(e.target.value); }}>
                <option value="normal">Normal</option>
                <option value="croissant">Prix croissant</option>
                <option value="decroissant">Prix décroissant</option>
            </select></div>
            {isLoading && <p>Chargement...</p>}
            {error && <p>{error}</p>}
            {visibleProducts.map(function (product) {
                return (
                    <article className="product-card card" key={product.id}>
                        <h3>{product.title}</h3>
                        <img src={product.thumbnail} alt={product.title} className="product-image" />
                        <p>Prix : {product.price} $</p>
                        <Link to={"/produit/" + product.id}>Détails</Link>{" "}
                        <button onClick={function () { handleAddToCart(product); }}>Ajouter au panier</button>{" "}
                        <button onClick={function () { handleAddFavorite(product); }}>Ajouter aux favoris</button>
                    </article>
                );
            })}
        </main>
    );
}
