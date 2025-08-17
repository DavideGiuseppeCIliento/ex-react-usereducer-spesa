import { useState } from "react";
import ProductList from "../elements/ProductList";

export default function HomePage() {
  const [addedProducts, setAddedProducts] = useState([]);

  return (
    <>
      <div className="container text-center py-3">
        <h1>Lista Prodotti</h1>
        <div className="row d-flex justify-content-center">
          <ProductList setAddedProducts={setAddedProducts} />
        </div>
      </div>

      <div className="container text-center py-3">
        <h1>Carrello</h1>
        <div className="row d-flex justify-content-center">
          {addedProducts.length > 0 ? (
            addedProducts.map((p, i) => {
              return (
                <div
                  key={i}
                  className="col-12 d-flex justify-content-center  m-2"
                >
                  <div className="card w-50">
                    <div className="card-body">
                      <h5 className="card-title">{p.name}</h5>
                      <p className="card-text">{p.price}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p>Il carrello è vuoto.</p>
          )}
        </div>
      </div>

      <div className="container text-center py-3">
        <h1>Totale da pagare</h1>
        <div className="row d-flex justify-content-center">
          <div className="col">
            {addedProducts.reduce(
              (sum, p) => sum + Number(p.price) * (p.quantity ?? 1),
              0
            )}
          </div>
        </div>
      </div>
    </>
  );
}
