import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      setFormData({ email: "", password: "" });
      navigate("/");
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
        placeholder="Enter your password :  "
      />
      <button>Submit</button>
    </form>
  );
};
export default Login;
