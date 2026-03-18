import { useState } from "react";
import "./App.css";
import Home from "./pages/home";
import Cart from "./pages/cart";
import Shop from "./pages/shop";
import { Link, Routes, Route } from "react-router-dom";

function App() {
    const [currentCart, setCart] = useState([]);
    const [quantities, setQuantities] = useState({});

    const handleIncrease = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: prev[id] + 1,
        }));
    };

    const handleDecrease = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: Math.max(prev[id] - 1, 0),
        }));
    };

    const addToCart = (product, qty) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + qty }
                        : item,
                );
            }
            return [...prev, { ...product, qty }];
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
                    Cart ({currentCart.reduce((sum, item) => sum + item.qty, 0)}
                    )
                </Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/shop"
                    element={
                        <Shop
                            currentCart={currentCart}
                            handleIncrease={handleIncrease}
                            handleDecrease={handleDecrease}
                            addToCart={addToCart}
                            quantities={quantities}
                            setQuantities={setQuantities}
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
                        />
                    }
                />
            </Routes>
        </div>
    );
}
export default App;
