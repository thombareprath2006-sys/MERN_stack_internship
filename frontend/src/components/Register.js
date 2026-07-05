import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData.email, formData.password);
      setFormData({ email: "", password: "" });
      navigate("/login");
    } catch (error) {
      console.error("Error", error);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Write your email:  "
      />
      <input
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Set your password :  "
      />
      <button>Submit</button>
    </form>
  );
};
export default Register;
