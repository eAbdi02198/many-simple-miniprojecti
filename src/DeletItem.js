import React, { useState } from "react";
import Item from "./Item";
import './DeletItem.css'
export default function DeletItem() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Sara", age: 30 },
    { id: 3, name: "Reza", age: 22 },
  ]);

  const deletuser = (idd) => setUsers(users.filter((user) => user.id !== idd));

  return (
    <div className="deletitem-page">
      <ul>
        {users.map((user) => (
          <Item {...user} key={user.id} funck={() => deletuser(user.id)} />
        ))}
      </ul>
    </div>
  );
}