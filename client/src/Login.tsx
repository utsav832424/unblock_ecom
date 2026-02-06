import axios from 'axios';
import React from 'react'
import { Link } from 'react-router';

function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/users/login", {
        
        email,
        password,
      });
      console.log("Login successful:", response.data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      if(response.data.user.role === "admin"){
        window.location.href = "/admin";
      } else {
        window.location.href = "/user";
      }
         setMessage("Login successful!");
    } catch (error) {
      console.error("Login failed:", error);
         setMessage("Login failed. Please try again.");
    }
  };
  return (
    
   <>
    <span>{message}</span>
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <h2>Login</h2>
      <div className='mb-4'>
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
      <div className='mb-4'>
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
      <button type="submit">Login</button>
    Don't have an account? <Link to="/">Register</Link>
    </form>
    </>
  )
}

export default Login