import { NavLink, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <div className="header-container">
      <h1> My Bookshelf</h1>
      <Navigation />
    </div>
  );
}

function Navigation() {
  return (
    <div className="header-navigation-div">
      <NavLink to="/" className={"btn"}>
        Home
      </NavLink>
      <NavLink to="/books" className={"btn"}>
        My Books
      </NavLink>
      <NavLink to="/add" className={"btn"}>
        New Book
      </NavLink>
    </div>
  );
}
