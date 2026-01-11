import { BrowserRouter } from "react-router-dom";
import AppContent from "./components/appContent/AppContent";
import Header from "./components/header/Header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <AppContent />
    </BrowserRouter>
  );
}
