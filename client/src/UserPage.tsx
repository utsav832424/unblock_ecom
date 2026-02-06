import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function UserPage() {
  const user = localStorage.getItem("user");
  const parsedUser = user ? JSON.parse(user) : null;
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(null);

  const { connected, publicKey ,disconnect} = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<number | null>(null);

  const getBalance = async () => {
    if (publicKey) {
      try {
        const balance = await connection.getBalance(publicKey);
        setBalance(balance / 1e9);
      } catch (error) {
        console.error("Failed to get wallet balance:", error);
      }
    }
  };

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/users/logout",{},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      console.log("Logout successful:", response.data);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      disconnect()
      navigate("/login",{replace:true});
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    getBalance();
    const token = localStorage.getItem("token");
    
    setToken(token);
  }, [connected, publicKey]);
  return (
    <>
      <div className="text-xl font-bold">
        {parsedUser ? `Welcome, ${parsedUser.name}!` : "Please log in."}
      </div>
      <button onClick={handleLogout}>Logout</button>
      <WalletMultiButton />
      <div className="mt-4">
        {connected} Address: {publicKey ? publicKey.toString() : null}
      </div>
      <div className="">
        balance: {balance !== null ? `${balance} SOL` : "N/A"}
      </div>
    </>
  );
}

export default UserPage;
