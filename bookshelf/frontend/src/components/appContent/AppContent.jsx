import { Routes, Route } from "react-router-dom";

import NewBookPage from "./newBookPage/NewBookPage";

export default function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<div>Home</div>} />
      <Route path="/newBook" element={<NewBookPage />} />
    </Routes>
  );
}
