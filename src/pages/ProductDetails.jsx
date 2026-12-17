import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../redux/actions/productThunks";

export default function ProductDetails() {
    const { id } = useParams();
    const dispatchAction = useDispatch();
    const productList = useSelector(function (state) { return state.products.products; });
    const [quantity, setQuantity] = useState(1);

    useEffect(function () {
        if (productList.length === 0) dispatchAction(fetchProducts());
    }, [dispatchAction, productList.length]);

    const product = productList.find(function (item) { return item.id === Number(id); });

    function handleAddToCart() {
        dispatchAction({ type: "ADD_TO_CART", payload: { product: product, quantity: Number(quantity) } });
    }

    if (!product) return <p>Produit introuvable ou chargement...</p>;

    return (
        <main className="container page-container">
            <h1>{product.title}</h1>
            <img src={product.thumbnail} alt={product.title} className="detail-image" />
            <p>Description : {product.description}</p>
            <p>Prix : {product.price} $</p>
            <p>Quantité disponible : {product.stock}</p>
            <p>Tags : {product.tags ? product.tags.join(", ") : "Aucun"}</p>
            <p>SKU : {product.sku}</p>
            <h2>Commentaires</h2>
            {product.reviews && product.reviews.map(function (review, index) {
                return <p key={index}>{review.reviewerName} : {review.comment}</p>;
            })}
            <label>Quantité souhaitée : </label>
            <input type="number" min="1" max={product.stock} value={quantity}
                onChange={function (e) { setQuantity(e.target.value); }} />
            <button onClick={handleAddToCart}>Ajouter au panier</button>
        </main>
    );
}
