import { useState } from "react";
import { useEffect } from "react";
import { BACKEND_URL } from "../../../config";
import "./MyBooksPage.css";

export default function MyBooksPage() {
  // const [books, setBooks] = useState([
  //   { title: "Harry Potter", author: "JK", year: 123, id: 1 },
  //   { title: "Hungar Games", author: "BD", year: 234, id: 2 },
  //   { title: "Percy Jackson", author: "Rick Riordan", year: 1999, id: 3 },
  // ]);

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch(`${BACKEND_URL}/books`)
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="myBooks">
      {books.map((book) => (
        <div className="book-preview" key={book.id}>
          <h2>{book.title}</h2>
          <p>Written by {book.author}</p>
        </div>
      ))}
    </div>
  );
}
