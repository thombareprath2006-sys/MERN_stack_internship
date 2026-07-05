import { useState, useEffect } from "react";
import { fetchProductById, updateProduct } from "../services/api";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const [isEditing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
  });
  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await fetchProductById(id);
        setProduct(response.data);
        setFormData(response.data);
      } catch (error) {
        console.error("Error: ", error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleChange = async (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await updateProduct(id, formData);
      setProduct(formData);
      setEditing(false);
    } catch (error) {
      console.error("error:", error);
    }
  };

  if (loading === true) {
    return <div>Loading.....</div>;
  }
  if (product === null) {
    return <div>Product not found. </div>;
  } else {
    if (isEditing === false) {
      return (
        <div>
          <h2>Product details</h2>
          <div>
            {product.name} - {product.price} - instock:{product.instock}
          </div>
          <button onClick={() => setEditing(true)}> Edit </button>
        </div>
      );
    }
    if (isEditing === true) {
      return (
        <form>
          <input
            name="name"
            value={formData.name}
            placeholder="new product's name:"
            onChange={handleChange}
          />
          <input
            name="price"
            value={formData.price}
            placeholder="new product's price: "
            type="number"
            onChange={handleChange}
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditing(false)}>cancel</button>
        </form>
      );
    }
  }
};

export default ProductDetail;
