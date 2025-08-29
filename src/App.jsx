import React, { useState, useEffect } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try{
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const json = await res.json();
        setProducts(json);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const fetchProductDetails = async (id) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product details");
      const json = await res.json();
      setSelectedProduct(json);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <center><h1>🛍 Product Catalogue</h1></center>

      {selectedProduct && (
        <button
          onClick={() => setSelectedProduct(null)}
          style={{ marginBottom: "15px", padding: "8px" }}
        >
          ← Back to Catalogue
        </button>
      )}

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!selectedProduct && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "50px",
            marginTop: "50px",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={p.image}
                alt={p.title}
                style={{
                  width: "200px",
                  height: "100px",
                  objectFit: "contain",
                  marginBottom: "50px",
                }}
              />
              <h3 style={{ fontSize: "16px", marginBottom: "5px" }}>
                {p.title}
              </h3>
              <p style={{ fontWeight: "bold", color: "green" }}>${p.price}</p>
              <button
                onClick={() => fetchProductDetails(p.id)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: "6px",
                  background: "blue",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedProduct && (
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            background: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            maxWidth: "600px",
          }}
        >
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            style={{
              width: "200px",
              height: "200px",
              objectFit: "contain",
              marginBottom: "15px",
            }}
          />
          <h2>{selectedProduct.title}</h2>
          <p style={{ fontWeight: "bold", color: "green" }}>
            ${selectedProduct.price}
          </p>
          <p>{selectedProduct.description}</p>
          <p>
            <strong>Category:</strong> {selectedProduct.category}
          </p>
        </div>
      )}
    </div>
  );
}
