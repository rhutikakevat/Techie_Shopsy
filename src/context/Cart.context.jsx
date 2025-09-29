import { createContext, useContext, useEffect } from "react";
import { useState } from "react";

const CartContext = createContext();

export const useCartProvider = () => {
  return useContext(CartContext);
};

export const products = [
  { id: 1, name: "iPhone 14 Pro", price: 99999, qty: 1 },
  { id: 2, name: "Samsung Galaxy S23 Ultra", price: 89999, qty: 2 },
  { id: 3, name: "Google Pixel 7 Pro", price: 79999, qty: 3 },
  { id: 4, name: "OnePlus 11", price: 69999, qty: 4 },
  { id: 5, name: "Sony Xperia 1 IV", price: 109999, qty: 5 },
  { id: 6, name: "Xiaomi 13 Pro", price: 74999, qty: 6 },
  { id: 7, name: "Oppo Find X5 Pro", price: 64999, qty: 7 },
  { id: 8, name: "Motorola Edge Plus", price: 59999, qty: 8 },
  { id: 9, name: "Asus ROG Phone 6", price: 89999, qty: 9 },
  { id: 10, name: "Nokia XR20", price: 49999, qty: 10 },
  { id: 11, name: "Vivo X80 Pro", price: 69999, qty: 11 },
  { id: 12, name: "Realme GT 2 Pro", price: 59999, qty: 12 },
];

export const CartProvider = ({ children }) => {
  // Load cart from localStorage if exit, else initialize as empty array

  const [cart, setCart] = useState(() => {
    // localStorage.removeItem("cart");
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // Save cart to localStorage whenever it changes, to persist cart data

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Function to add product to cart, increment qty if already in cart and add new product

  const addToCart = (productId) => {
    const cartProduct = products.find((p) => p.id === productId);

    if (!cartProduct) return;

    const existingCartProduct = cart.find((item) => item.id === productId);

    if (existingCartProduct) {
      setCart(
        cart.map((item) =>
          item && item.id === productId ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...cartProduct }]);
    }
  };

  const removeFromCart = (productId) => {};

  const updateQuantity = (productId, newQty) => {};

  const checkoutHandler = () => {};

  // Function to add product to cart, simple add if not already in cart

  //   const addToCart = (productId) => {
  //     const cartProduct = products.find((p) => p.id === productId);

  //     if (!cartProduct) return;

  //     if (cartProduct && !cart.find((item) => item.id === productId)) {
  //       setCart([...cart, { ...cartProduct }]);
  //     }
  //   };

  const cartCount = cart.length;

  return (
    <CartContext.Provider
      value={{
        products,
        addToCart,
        cartCount,
        cart,
        removeFromCart,
        updateQuantity,
        checkoutHandler,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
