import React, { useState } from "react";
import "./User.css"; // فایل استایل جدا

export default function Users() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Sara", age: 30 },
    { id: 3, name: "Reza", age: 22 },
  ]);
const deletuser=(id)=>{
    setUsers(users.filter(user=>{
        return user.id !== id
    }))
}
  return (
    <div className="users-container">
      <h3>لیست کاربران</h3>
      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            {user.name} ({user.age})
            <button className="delete-btn" onClick={()=>deletuser(user.id)}>delete user</button>
          </li>
        ))}
      </ul>
    </div>
  );
}