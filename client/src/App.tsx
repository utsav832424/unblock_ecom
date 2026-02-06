import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import AdminPage from "./AdminPage";
import WalletContextProvider from "./WalletContextProvider";
import UserPage from "./UserPage";

function App() {
  return (
    <WalletContextProvider>
    <BrowserRouter>
      <nav className=" text-white flex justify-end space-x-4">
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/user" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
    </WalletContextProvider>
  );
}

export default App;
