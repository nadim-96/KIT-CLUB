import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import Router from "./Router.jsx";
import { SearchProvider } from "./SearchContext";  // ➤ NEW

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SearchProvider>        
      <Router />
    </SearchProvider>
  </StrictMode>
);
