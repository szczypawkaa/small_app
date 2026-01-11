import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

let content;
let logged_in = true;

if (logged_in) {
  content = <App />;
} else {
  content = "Hello";
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    {content}
  </StrictMode>
);
