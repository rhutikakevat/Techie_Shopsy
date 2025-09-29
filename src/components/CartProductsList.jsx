import { useCartProvider } from "../context/Cart.context";
import { Link } from "react-router-dom";

export default function CartProductsList() {
  const { cart, cartCount, removeFromCart, updateQuantity, checkoutHandler } = useCartProvider();
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryCharge = totalPrice > 1000 ? 0 : 50;
  const gst = totalPrice * 0.12;
  const grandTotal = totalPrice + deliveryCharge + gst;

  return (
    <>
      <main className="container py-4">
        <h2>Cart Products {cartCount > 0 && `(${cartCount})`}</h2>
        <hr className="mb-5" />

        {cart.length === 0 ? (
          <div className="text-center py-5">
            <h3>Your cart is empty!</h3>
            <p className="mb-4">Add some products to your cart.</p>
            <Link
              to="/"
              className="btn text-dark py-2 fw-semibold btn-sm mt-auto"
              style={{ backgroundColor: "rgba(241, 223, 54, 0.8)" }}
            >
              <span className="px-3">Continue Shopping</span>
            </Link>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              <div className="card-header bg-dark text-white">
                <h5 className="mb-0 py-3 fs-5 text-center">Cart Items</h5>
              </div>

              <div className="card-body p-0 border">
                {cart.map((product) => (
                  <div className="border-bottom p-3" key={product.id}>
                    <div className="row align-items-center">
                      <div className="col-md-5 py-2">
                        <h6>{product.name}</h6>
                        <span>Price: ₹{product.price} per item</span>
                      </div>

                      <div className="col-md-2">
                        <div className="d-flex align-items-center">
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() =>
                              updateQuantity(product.id, product.qty - 1)
                            }
                            disabled={product.qty <= 1}
                          >
                            -
                          </button>

                          <input
                            type="number"
                            className="form-control form-control-sm text-center"
                            style={{ width: "50px", borderColor: "grey" }}
                            value={product.qty}
                            onChange={(e) => e.target.value}
                          />

                          <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() =>
                              updateQuantity(product.id, product.qty + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="col-md-3 text-center">
                        <h6 className="fw-semibold">
                          Total Price: <br />₹
                          {(product.price * product.qty).toFixed(2)}
                        </h6>
                      </div>

                      <div className="col-md-2 text-center">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeFromCart(product.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4 mt-4 mt-lg-0">
              <div
                className="card shadow border-0 sticky-top"
                style={{
                  top: "20px",
                }}
              >
                <div className="card-header bg-dark text-white">
                  <h5 className="mb-0 py-2 ms-3 text-center">Order Summary</h5>
                </div>

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">
                      {cartCount > 1 ? "Total Products:" : "Total Product:"}
                    </span>
                    <span> {cartCount}</span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">Final Total Price:</span>
                    <span> ₹ {totalPrice.toFixed(2)}</span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">GST (12%):</span>
                    <span> ₹{gst.toFixed(2)}</span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">Delivery Charges: </span>
                    <span>
                      {totalPrice > 10000 ? (
                        <span className="text-success fw-bold text-uppercase">
                          Free
                        </span>
                      ) : (
                        <span className="text-danger fw-semibold">₹50</span>
                      )}
                    </span>
                  </div>

                  <hr />

                  <div className="d-flex fs-4 justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">Grand Total:</span>
                    <span> ₹{Math.round(grandTotal)}</span>
                  </div>

                  <button
                    className="btn btn-outline-dark w-100 fw-semibold mt-3"
                    type="button"
                    onClick={() => checkoutHandler()}
                  >
                    Proceed to Checkout
                  </button>

                  <div className="text-center mt-4">
                    <Link
                      to="/"
                      className="btn w-100 text-dark py-2 fw-semibold btn-sm mt-auto rounded"
                      style={{ backgroundColor: "rgba(241, 223, 54, 0.8)" }}
                    >
                      <span className="px-3">Continue Shopping</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
