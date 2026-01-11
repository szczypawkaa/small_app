import { useState } from "react";
import "./NewBookPage.css";

export default function NewBookPage() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
  });

  return (
    <form className="new-book-form">
      <div className="form-row">
        <label htmlFor="Title">Title</label>
        <input
          id="Title"
          value={book.title}
          onChange={(e) => setBook({ ...book, title: e.target.value })}
        />

        <label htmlFor="Author">Author</label>
        <input
          id="Author"
          value={book.author}
          onChange={(e) => setBook({ ...book, author: e.target.value })}
        />

        <label htmlFor="Year">Year</label>
        <input
          id="Year"
          value={book.year}
          onChange={(e) => setBook({ ...book, year: e.target.value })}
        />
      </div>
      <button className="btn">Add</button>
    </form>
  );
}
