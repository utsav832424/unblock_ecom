import axios from "axios";
import React from "react";
import { Link, useNavigate } from "react-router";

function Register() {
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState("");
  const navigate = useNavigate();

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/users/register", {
        name: username,
        email,
        password,
      });
      console.log("Registration successful:", response.data);
         setMessage("Registration successful! Please log in.");
         navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
         setMessage("Registration failed. Please try again.");
    }
  };
  return (
    <>
    <span>{message}</span>
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <h2>Register</h2>
      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="ml-2 py-1 border border-gray-300 rounded"
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="ml-2 py-1 border border-gray-300 rounded"
        />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="ml-2 py-1 border border-gray-300 rounded"
        />
      </div>
      <button type="submit">Register</button>
    Already have an account? <Link to="/login">Login here</Link>
    </form>
    </>
  );
}

export default Register;
