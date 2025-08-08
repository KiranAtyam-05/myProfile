import React from "react";
import ReactDOM from "react-dom/client";
import { Profile } from "./Profile"; // or App if you name your main component App
import "./Card.css"; // optional: add styles

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Profile />
  </React.StrictMode>
);
