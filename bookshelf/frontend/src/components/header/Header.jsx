import { NavLink, useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <nav className="header">
      <h1> My Bookshelf</h1>
      <Navigation />
    </nav>
  );
}

function Navigation() {
  return (
    <div className="header-navigation-div">
      <NavLink to="/" className={"header-navigation-button"}>
        Home
      </NavLink>
      <NavLink to="/myBooks" className={"header-navigation-button"}>
        My Books
      </NavLink>
      <NavLink to="/newBook" className={"header-navigation-button"}>
        New Book
      </NavLink>
    </div>
  );
}
