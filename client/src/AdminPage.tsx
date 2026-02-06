import axios from "axios";
import React, { useEffect } from "react";

function AdminPage() {
  const [message, setMessage] = React.useState("");
  let [users, setUsers] = React.useState([]);
  const token = localStorage.getItem("token");
  const getUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/users/getusers",{headers: { Authorization: `Bearer ${token}` }   }
      );
      console.log("Users retrieved:", response.data);
      setUsers(response.data.users);
      setMessage("Users retrieved successfully!");
    } catch (error) {
      setMessage("Failed to retrieve users. Please try again.");
    }
  };
  useEffect(() => {
    getUsers();
  }, []);
  return <>
    <h1>Admin Page</h1>
    <p>{message}</p>
    <ul className="list-disc pl-5">
      {users.map((user: any) => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  </>;
}

export default AdminPage;
