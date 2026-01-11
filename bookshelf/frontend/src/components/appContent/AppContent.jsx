import { Routes, Route } from "react-router-dom";

import NewBookPage from "./newBookPage/NewBookPage";
import HomePage from "./homePage/HomePage";
import MyBooksPage from "./myBookPage/MyBooksPage";

export default function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books" element={<MyBooksPage />} />
      <Route path="/add" element={<NewBookPage />} />
    </Routes>
  );
}
