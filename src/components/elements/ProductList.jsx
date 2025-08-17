import products from "../../assets/data/data";
console.log(products);

export default function ProductList({ setAddedProducts }) {
  function addToCart(p) {
    setAddedProducts((prev) =>
      prev.some((x) => x.name === p.name)
        ? updateProductQuantity(prev, p) // ← ritorna un nuovo array
        : [...prev, { ...p, quantity: 1 }]
    );
  }

  function removeFromCart(p) {
    setAddedProducts((prev) => prev.filter((item) => item.name !== p.name));
  }

  function updateProductQuantity(prev, p) {
    return prev.map((item) =>
      item.name === p.name
        ? { ...item, quantity: (item.quantity ?? 0) + 1 }
        : item
    );
  }

  return (
    <>
      {products.map((p, i) => {
        return (
          <div key={i} className="col-12 d-flex justify-content-center  m-2">
            <div className="card w-50">
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">{p.price}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart(p)}
                >
                  Aggiungi al carrello
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => removeFromCart(p)}
                >
                  Rimuovi dal carrello
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
