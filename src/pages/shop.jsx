import { useState, useEffect } from "react";

function Shop({ addToCart, setProducts, products }) {
    const [quantities, setQuantities] = useState({});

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
    }, [setProducts]);

    const stageIncrease = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: (prev[id] ?? 0) + 1,
        }));
    };

    const stageDecrease = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: Math.max((prev[id] ?? 0) - 1, 0),
        }));
    };

    const productsPopulate = () => {
        return products.map((product) => {
            const qty = quantities[product.id] ?? 0;

            return (
                <div className="product-card" key={product.id}>
                    <img src={product.image} alt={product.title} />
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                    <div className="handle-cart">
                        <div className="qtt-picker">
                            <button onClick={() => stageDecrease(product.id)}>
                                {" "}
                                -{" "}
                            </button>
                            <input
                                type="text"
                                value={qty}
                                onChange={(e) => {
                                    const newQty =
                                        parseInt(e.target.value, 10) || 0;
                                    setQuantities((prev) => ({
                                        ...prev,
                                        [product.id]: newQty,
                                    }));
                                }}
                            />
                            <button onClick={() => stageIncrease(product.id)}>
                                {" "}
                                +{" "}
                            </button>
                        </div>
                        <button
                            onClick={() => {
                                if (qty > 0) {
                                    addToCart(product, qty);
                                    setQuantities((prev) => ({
                                        ...prev,
                                        [product.id]: 0,
                                    }));
                                }
                            }}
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
            <h1>SHOP</h1>
            <div className="product-list">{productsPopulate()}</div>
        </div>
    );
}

export default Shop;
