import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
const path = location.pathname
  .replace(/\/index\.html$/, "/")
  .replace(/\/?$/, "/");
createRoot(document.getElementById("root")).render(<App path={path} />);
