import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Wishlist() {
    const dispatchAction = useDispatch();
    const wishItems = useSelector(function (state) { return state.favorites.items; });

    return (
        <main className="container page-container favorites-page">
            <div className="page-heading"><span className="eyebrow">VOTRE SÉLECTION</span><h1>Mes favoris</h1><p>Retrouvez ici les produits que vous avez aimés.</p></div>
            {wishItems.length === 0 ? (
                <div className="empty-state modern-empty"><div className="empty-icon">♡</div><h2>Aucun favori pour le moment</h2><p>Ajoutez des produits à vos favoris pour les retrouver facilement ici.</p><Link className="home-primary-btn" to="/boutique">Découvrir les produits <span>→</span></Link></div>
            ) : (
                <>
                    <p className="list-count">{wishItems.length} produit(s) dans votre sélection</p>
                    <div className="favorites-grid">
                        {wishItems.map(function (product) {
                            return (
                                <article className="modern-product-card favorite-card" key={product.id}>
                                    <Link className="modern-product-image" to={"/produit/" + product.id}><img src={product.thumbnail} alt={product.title} /></Link>
                                    <div className="modern-product-info"><span className="product-category">{product.category}</span><h3>{product.title}</h3><div className="modern-product-footer"><strong>{product.price} $</strong><Link to={"/produit/" + product.id}>Voir le produit</Link></div><button className="remove-favorite-btn" type="button" onClick={function () { dispatchAction({ type: "REMOVE_FAVORITE", payload: product.id }); }}>Retirer des favoris</button></div>
                                </article>
                            );
                        })}
                    </div>
                </>
            )}
        </main>
    );
}
