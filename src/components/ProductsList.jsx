import { useCartProvider } from "../context/Cart.context";

export default function ProductsList() {
  const { products, addToCart } = useCartProvider();

  return (
    <>
      <main className="container py-4">
        <h2 className="py-2">Our Products ({products.length})</h2>
        <hr />

        <div className="row g-4">
          {products.map((product) => (
            <div
              className="col-xl-3 col-lg-4 col-md-6 col-sm-12"
              key={product.id}
            >
              <div className="card h-100 shadow-sm border-0 rounded">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-semibold py-2">
                    {product.name}
                  </h5>

                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span>Price: ₹{product.price}</span>

                    <span>Qty: {product.qty}</span>
                  </div>
                  <hr />

                  <button
                    className="btn text-dark w-100 py-2 fw-semibold btn-sm mt-auto"
                    style={{ backgroundColor: "rgba(241, 223, 54, 0.8)" }}
                    onClick={() => addToCart(product.id)}
                  >
                    Add to Cart
                  </button>
                </div>  
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
