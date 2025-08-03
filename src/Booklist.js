import React, { useState } from "react";
import "./Booklist.css";
import { FaBookOpen } from "react-icons/fa6";

export default function Booklist() {
  const [title, setTitle] = useState("");
  const [auther, setAuther] = useState("");
  const [year, setYear] = useState("");
  const [booksinfo, setBooksinfo] = useState([]);

  const submithanler = () => {
    if (title && auther && year) {
      setBooksinfo([...booksinfo, { title, auther, year }]);
      setTitle("");
      setAuther("");
      setYear("");
    }
  };

  return (
    <div className="book-list-page">
      <h1>
        <FaBookOpen color="orange" /> BookListSabzLearn
      </h1>
      <div className="book-form-container">
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Author"
            value={auther}
            onChange={(e) => setAuther(e.target.value)}
          />
          <input
            type="text"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
          <button type="button" onClick={submithanler}>
            Add Book
          </button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
            </tr>
          </thead>
          <tbody>
            {booksinfo.map((bookinfo, index) => (
              <tr key={index}>
                <td>{bookinfo.title}</td>
                <td>{bookinfo.auther}</td>
                <td>{bookinfo.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}