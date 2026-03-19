import { useState } from "react";
import "./App.css";
import Home from "./pages/home";
import Cart from "./pages/cart";
import Shop from "./pages/shop";
import { Link, Routes, Route } from "react-router-dom";

function App() {
    const [currentCart, setCart] = useState([]);
    const [products, setProducts] = useState([]);

    const handleIncrease = (id) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item,
            ),
        );
    };

    const handleDecrease = (id) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
                    : item,
            ),
        );
    };

const addToCart = (product, quantity) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);
    if (existing) {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }
    return [...prev, { ...product, quantity }];
  });
};
    return (
        <div className="App">
            <nav>
                <Link className="nav-link" to="/">
                    {" "}
                    Home
                </Link>
                <Link className="nav-link" to="/shop">
                    Shop
                </Link>
                <Link className="nav-link" to="/cart">
                    Cart (
                    {currentCart.reduce((sum, item) => sum + item.quantity, 0)})
                </Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/shop"
                    element={
                        <Shop
                            addToCart={addToCart}
                            products={products}
                            setProducts={setProducts}
                        />
                    }
                />
                <Route
                    path="/cart"
                    element={
                        <Cart
                            currentCart={currentCart}
                            handleIncrease={handleIncrease}
                            handleDecrease={handleDecrease}
                            setCart={setCart}
                        />
                    }
                />
            </Routes>
        </div>
    );
}
export default App;
