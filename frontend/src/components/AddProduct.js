import { useState } from "react";
import { createProduct } from "../services/api";

const AddProduct = () => {
  const [formData, setFormData] = useState({ name: "", price: "" });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProduct(formData);
      setFormData({ name: "", price: "" });
    } catch (error) {
      console.error("Error", error);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Write Product's name: "
      />
      <input
        name="price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        placeholder="Write Price of Product: "
      />
      <button>Submit</button>
    </form>
  );
};

export default AddProduct;
