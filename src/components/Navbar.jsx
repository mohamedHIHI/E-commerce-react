import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="store-header">
            <nav className="navbar navbar-expand-lg container py-3">
                <Link className="navbar-brand store-logo" to="/">Rovella </Link>
                <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                    <Link className="nav-link" to="/">Accueil</Link>
                    <Link className="nav-link" to="/boutique">Boutique</Link>
                    <Link className="nav-link" to="/favoris">Favoris</Link>
                    <Link className="nav-link" to="/panier">Panier</Link>
                    <Link className="nav-link" to="/commandes">Commandes</Link>
                </div>
            </nav>
        </header>
    );
}
