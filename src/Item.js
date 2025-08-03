import React from "react";
import "./Item.css";

export default function Item({ name, funck }) {
  return (
    <li>
      {name}
      <button onClick={funck}>Delete User</button>
    </li>
  );
}