import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function OrdersList() {
    const orderList = useSelector(function (state) { return state.orders.items; });

    return (
        <main className="container page-container">
            <div className="page-heading"><span className="eyebrow">SUIVI</span><h1>Historique des commandes</h1></div>
            {orderList.length === 0 ? <p>Aucune commande effectuée.</p> : (
                <div className="table-responsive"><table className="table table-hover align-middle">
                    <thead>
                        <tr><th>Numéro</th><th>Date</th><th>Montant total</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {orderList.map(function (order) {
                            return (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{order.date}</td>
                                    <td>{order.total.toFixed(2)} $</td>
                                    <td><Link to={"/commande/" + order.id}>Détails</Link></td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table></div>
            )}
        </main>
    );
}
