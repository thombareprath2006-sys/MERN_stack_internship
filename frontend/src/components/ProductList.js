import React from "react";
import { useState, useEffect } from "react";
import { fetchProducts } from "../services/api";
import { Link } from "react-router-dom";
import { deleteProduct } from "../services/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchProducts();
        setProducts(response.data);
      } catch (error) {
        console.error("Error: ", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      const new_products = products.filter((product) => product._id != id);
      setProducts(new_products);
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  if (loading === true) {
    return <div>Loading.....</div>;
  } else {
    return (
      <div>
        <h2>Products</h2>
        <div>
          {products.map((product) => (
            <div key={product._id}>
              <Link to={`/products/${product._id}`}>
                {product.name} - {product.price}
              </Link>
              <button onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    );
  }
};

export default ProductList;
