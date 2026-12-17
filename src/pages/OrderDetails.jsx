import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function OrderDetails() {
    const { id } = useParams();
    const orderList = useSelector(function (state) { return state.orders.items; });
    const currentOrder = orderList.find(function (item) { return item.id === Number(id); });

    if (!currentOrder) return <p>Commande introuvable.</p>;

    return (
        <main className="container page-container">
            <div className="page-heading"><span className="eyebrow">SUIVI DE COMMANDE</span><h1>Détails de la commande</h1></div>
            <p>Numéro de commande : {currentOrder.id}</p>
            <p>Date : {currentOrder.date}</p>
            <h2>Informations du client</h2>
            <p>Nom : {currentOrder.customer.nom}</p>
            <p>Prénom : {currentOrder.customer.prenom}</p>
            <p>Adresse : {currentOrder.customer.adresse}</p>
            <p>Ville : {currentOrder.customer.ville}</p>
            <p>Téléphone : {currentOrder.customer.telephone}</p>
            <p>E-mail : {currentOrder.customer.email}</p>
            <h2>Produits commandés</h2>
            {currentOrder.products.map(function (product) {
                return (
                    <p key={product.id}>
                        {product.title} - Prix unitaire : {product.price} $ - Quantité : {product.quantity}
                    </p>
                );
            })}
            <h2>Montant total : {currentOrder.total.toFixed(2)} $</h2>
        </main>
    );
}
