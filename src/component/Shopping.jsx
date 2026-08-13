import React, { useState, useEffect } from "react";

function App() {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 50000,
    quantity: 1,
  });

  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(product.price * product.quantity);
  }, [product]);

  const handleQuantityChange = (e) => {
    setProduct({
      ...product,
      quantity: e.target.value,
    });
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>🛒 Shopping Cart</h1>

      <table
        align="center"
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ borderCollapse: "collapse", width: "60%" }}
      >
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Quantity</th>
            <th>Total (₹)</th>
            
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>
              <input
                type="number"
                min="1"
                value={product.quantity}
                onChange={handleQuantityChange}
              />
            </td>
            <td>{total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;