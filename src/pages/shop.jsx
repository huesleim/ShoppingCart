import { useState, useEffect } from "react";

function Shop({ addToCart, handleIncrease, handleDecrease, currentCart, quantities, setQuantities }) {
    const [products, setProducts] = useState([]);


    useEffect(() => {
        fetch("https://fakestoreapi.com/products/category/jewelery")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                const initialQuantities = {};
                data.forEach((p) => {
                    initialQuantities[p.id] = 0;
                });
                setQuantities(initialQuantities);
            });
    }, []);

    const productsPopulate = () => {
        return products.map((product) => {

            return (
                <div className="product-card" key={product.id}>
                    <img src={product.image} alt={product.title} />
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                    <div className="handle-cart">
                        <div className="qtt-picker">
                            <button onClick={() => handleDecrease(product.id)}>
                                -
                            </button>
                            <input
                                type="text"
                                value={quantities[product.id] ?? 0}
                                readOnly
                            />
                            <button onClick={() => handleIncrease(product.id)}>
                                +
                            </button>
                        </div>
                        <button
                            onClick={() =>
                                addToCart(product, quantities[product.id])
                            }
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            );
        });
    };

    return (
        <div>
            <h1> SHOP </h1>
            <div className="product-list">{productsPopulate()}</div>
        </div>
    );
}

export default Shop;
