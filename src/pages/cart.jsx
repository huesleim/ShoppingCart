import { useEffect } from "react";
function Cart({ currentCart, handleIncrease, handleDecrease, setCart }) {
    useEffect(() => {
        setCart((prev) => prev.filter((item) => item.quantity > 0));
    }, [setCart]);

    const renderCart = () => {
        return currentCart.map((product) => (
            <div className="cart-element" key={product.id}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p>${product.price}</p>
                <p>Qty: {product.quantity}</p>
                <div className="qtt-picker">
                    <button onClick={() => handleDecrease(product.id)}>
                        {" "}
                        -{" "}
                    </button>
                    <input
                        type="text"
                        value={product.quantity}
                        onChange={(e) => {
                            const newQty = parseInt(e.target.value, 10) || 0;
                            setCart((prev) =>
                                prev.map((item) =>
                                    item.id === product.id
                                        ? { ...item, quantity: newQty }
                                        : item,
                                ),
                            );
                        }}
                    />
                    <button onClick={() => handleIncrease(product.id)}>
                        {" "}
                        +{" "}
                    </button>
                </div>
            </div>
        ));
    };

    return (
        <div className="cart-list">
            <h1>CART</h1>
            {currentCart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                renderCart()
            )}
        </div>
    );
}

export default Cart;
