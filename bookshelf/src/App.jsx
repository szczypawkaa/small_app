import { useState } from "react";
import "./styles.css";

export default function App() {
  const [title, setTitle] = useState("AB");

  return (
    <form className="new-book-form">
      <div className="form-row">
        <label htmlFor="bookName">Name</label>
        <input
          id="bookName"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="bookAuthor">Author</label>
        <input type="text" id="bookAuthor" />

        <label htmlFor="bookYear">Year</label>
        <input type="number" id="bookYear" />
      </div>
      <button className="btn">Add</button>
    </form>
  );
}
