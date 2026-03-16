function Cart({ currentCart, handleIncrease, handleDecrease }) {
    const renderCart = () => {
        return currentCart.map((p) => (
            <div className="cart-element" key={p.id}>
                <img src={p.image} alt={p.title} />
                <h3>{p.title}</h3>
                <p>${p.price}</p>
                <p>Qty: {p.qty}</p>
                <div className="qtt-picker">
                    <button onClick={() => handleDecrease(p.id)}> - </button>
                    <input type="text" value={quantities[p.id] ?? 0} readOnly />
                    <button onClick={() => handleIncrease(p.id)}> + </button>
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
