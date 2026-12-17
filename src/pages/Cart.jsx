import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Cart() {
    const dispatchAction = useDispatch();
    const cartItems = useSelector(function (state) { return state.cart.items; });

    const itemCount = cartItems.reduce(function (total, item) { return total + item.quantity; }, 0);
    const grandTotal = cartItems.reduce(function (total, item) { return total + item.price * item.quantity; }, 0);

    function updateQuantity(id, quantity) {
        if (Number(quantity) >= 1) {
            dispatchAction({ type: "UPDATE_CART_QUANTITY", payload: { id: id, quantity: Number(quantity) } });
        }
    }

    function submitOrder(e) {
        e.preventDefault();
        if (cartItems.length === 0) return;
        const checkoutForm = e.target;
        const customer = {
            nom: checkoutForm.nom.value,
            prenom: checkoutForm.prenom.value,
            adresse: checkoutForm.adresse.value,
            ville: checkoutForm.ville.value,
            telephone: checkoutForm.telephone.value,
            email: checkoutForm.email.value
        };
        const order = {
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            customer: customer,
            products: cartItems,
            total: grandTotal
        };
        dispatchAction({ type: "ADD_ORDER", payload: order });
        dispatchAction({ type: "CLEAR_CART" });
        checkoutForm.reset();
        alert("Commande enregistrée !");
    }

    return (
        <main className="container page-container cart-page">
            <div className="page-heading"><span className="eyebrow">VOTRE COMMANDE</span><h1>Mon panier</h1><p>Vérifiez vos articles avant de confirmer votre commande.</p></div>
            {cartItems.length === 0 ? (
                <div className="empty-state modern-empty"><div className="empty-icon">🛍</div><h2>Votre panier est vide</h2><p>Vous n'avez pas encore ajouté de produit à votre panier.</p><Link className="home-primary-btn" to="/boutique">Continuer mes achats <span>→</span></Link></div>
            ) : (
                <div className="cart-layout">
                    <section className="cart-items-section">
                        <div className="cart-list-heading"><h2>Articles sélectionnés</h2><span>{itemCount} article(s)</span></div>
                        {cartItems.map(function (item) {
                            return (
                                <article className="cart-item-card" key={item.id}>
                                    <Link className="cart-item-image" to={"/produit/" + item.id}><img src={item.thumbnail} alt={item.title} /></Link>
                                    <div className="cart-item-details"><span className="product-category">{item.category}</span><h3>{item.title}</h3><p>Prix unitaire : {item.price} $</p><button className="cart-remove-btn" type="button" onClick={function () { dispatchAction({ type: "REMOVE_FROM_CART", payload: item.id }); }}>Supprimer</button></div>
                                    <div className="cart-item-side"><strong>{(item.price * item.quantity).toFixed(2)} $</strong><label>Quantité<input type="number" min="1" value={item.quantity} onChange={function (e) { updateQuantity(item.id, e.target.value); }} /></label></div>
                                </article>
                            );
                        })}
                        <Link className="back-to-shop" to="/boutique">← Continuer mes achats</Link>
                    </section>
                    <aside className="cart-summary">
                        <h2>Récapitulatif</h2><div className="summary-line"><span>Nombre d'articles</span><strong>{itemCount}</strong></div><div className="summary-line"><span>Sous-total</span><strong>{grandTotal.toFixed(2)} $</strong></div><div className="summary-line total-line"><span>Total</span><strong>{grandTotal.toFixed(2)} $</strong></div>
                        <h3>Informations de livraison</h3>
                        <form className="checkout-form modern-checkout" onSubmit={submitOrder}>
                            <label>Nom<input name="nom" placeholder="Votre nom" required /></label>
                            <label>Prénom<input name="prenom" placeholder="Votre prénom" required /></label>
                            <label>Adresse<input name="adresse" placeholder="Votre adresse" required /></label>
                            <label>Ville<input name="ville" placeholder="Votre ville" required /></label>
                            <label>Téléphone<input name="telephone" type="tel" placeholder="Votre téléphone" required /></label>
                            <label>E-mail<input name="email" type="email" placeholder="exemple@email.com" required /></label>
                            <button className="checkout-btn" type="submit">Confirmer la commande</button>
                        </form>
                    </aside>
                </div>
            )}
        </main>
    );
}
