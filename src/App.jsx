import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Header from "./components/Header";
import { CartProvider } from "./context/Cart.context";
import ProductsList from "./components/ProductsList";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <>
      <CartProvider>
        <Header />
        <ProductsList />
      </CartProvider>
    </>
  );
}
