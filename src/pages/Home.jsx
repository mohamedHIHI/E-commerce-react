import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProducts } from "../redux/actions/productThunks";

export default function Home() {
    const dispatchAction = useDispatch();
    const productList = useSelector(function (state) { return state.products.products; });
    const isLoading = useSelector(function (state) { return state.products.loading; });
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(function () {
        if (productList.length === 0) dispatchAction(fetchProducts());
    }, [dispatchAction, productList.length]);

    const featuredList = productList.slice(0, 5);
    const activeProduct = featuredList[slideIndex];

    function showPrevious() {
        if (featuredList.length > 0) {
            setSlideIndex(function (prevIndex) {
                return prevIndex === 0 ? featuredList.length - 1 : prevIndex - 1;
            });
        }
    }

    function showNext() {
        if (featuredList.length > 0) {
            setSlideIndex(function (prevIndex) {
                return prevIndex === featuredList.length - 1 ? 0 : prevIndex + 1;
            });
        }
    }

    return (
        <main className="home-page">
            <section className="home-hero container">
                <div className="hero-copy">
                    <span className="eyebrow">BIENVENUE CHEZ Rovella</span>
                    <h1>Le plaisir de trouver<br />ce qu'il vous faut.</h1>
                    <p>Découvrez une sélection de produits soigneusement choisis, avec une expérience d'achat simple et agréable.</p>
                    <Link className="home-primary-btn" to="/boutique">Explorer la boutique <span>→</span></Link>
                </div>
                <div className="hero-decoration">
                    <div className="hero-circle"></div>
                    <span className="hero-tag">NEW<br />COLLECTION</span>
                    <span className="hero-star">✦</span>
                </div>
            </section>

            <section className="container home-slider-section">
                <div className="home-section-title"><div><span className="eyebrow">À LA UNE</span><h2>Le produit du moment</h2></div><span className="section-note">Notre sélection pour vous</span></div>
                {activeProduct && (
                    <div className="home-slider-card">
                        <div className="slider-image-wrap"><img src={activeProduct.thumbnail} alt={activeProduct.title} /></div>
                        <div className="slider-product-info">
                            <span className="product-kicker">SÉLECTION Rovella</span>
                            <h3>{activeProduct.title}</h3>
                            <p>{activeProduct.description}</p>
                            <div className="slider-bottom"><strong>{activeProduct.price} $</strong><Link to={"/produit/" + activeProduct.id}>Découvrir <span>→</span></Link></div>
                        </div>
                        <div className="slider-controls"><button type="button" onClick={showPrevious} aria-label="Produit précédent">‹</button><span>{slideIndex + 1} / {featuredList.length}</span><button type="button" onClick={showNext} aria-label="Produit suivant">›</button></div>
                    </div>
                )}
                {isLoading && <p className="loading-message">Chargement des produits...</p>}
            </section>

            <section className="container home-products-section">
                <div className="home-section-title"><div><span className="eyebrow">À DÉCOUVRIR</span><h2>Nos produits populaires</h2></div><Link className="text-link" to="/boutique">Voir toute la boutique →</Link></div>
                <div className="home-product-grid">
                    {productList.slice(0, 4).map(function (product) {
                        return (
                            <article className="modern-product-card" key={product.id}>
                                <Link className="modern-product-image" to={"/produit/" + product.id}><img src={product.thumbnail} alt={product.title} /></Link>
                                <div className="modern-product-info"><span className="product-category">{product.category}</span><h3>{product.title}</h3><div className="modern-product-footer"><strong>{product.price} $</strong><Link to={"/produit/" + product.id}>Voir le produit</Link></div></div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
