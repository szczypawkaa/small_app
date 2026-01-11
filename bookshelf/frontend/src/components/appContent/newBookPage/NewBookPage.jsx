import { useState } from "react";
import "./NewBookPage.css";

export default function NewBookPage() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // zapobiega przeładowaniu strony
    fetch("http://localhost:5000/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    })
      .then((res) => res.json())
      .then((newBook) => {
        console.log("Added:", newBook);
        setBook({ title: "", author: "", year: "" }); // reset formularza
      });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(book);
  // };

  return (
    <form className="new-book-form" onSubmit={handleSubmit}>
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
