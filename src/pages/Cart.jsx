import CartProductsList from "../components/CartProductsList";
import Header from "../components/Header";
import { CartProvider } from "../context/Cart.context";

export default function Cart() {
  return (
    <CartProvider>
      <Header />

      <CartProductsList />
    </CartProvider>
  );
}
