import { useCartProvider } from "../context/Cart.context";
export default function Header() {
  const { cartCount } = useCartProvider();

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "rgba(241, 223, 54, 0.8)" }}
      >
        <div className="container-fluid py-2 mt-2 me-3">
          <h1 className="navbar-brand display-1 ms-5 fw-semibold">
            Techie Shopsy
          </h1>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-5 fw-semibold">
              <li className="nav-item">
                <a className="nav-link" href="/">
                  Products
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link position-relative" href="/cart">
                  Cart
                  {cartCount > 0 && (
                    <span className="badge position-absolute top-0 start-100 translate-middle rounded-pill bg-danger">
                      {cartCount}
                    </span>
                  )}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
