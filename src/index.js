import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Hook_ControlledButtonState from "./Counter";
import EmojiCounter from "./EmojiCounter";
import MoodWeatherWidget from "./MoodWeatherWidget";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <Hook_ControlledButtonState />
    <EmojiCounter pic="Love" />
    <EmojiCounter pic="Happy" />
    <EmojiCounter pic="Like" /> */}
    <MoodWeatherWidget pic="Sunny" />
    <MoodWeatherWidget pic="Rainy" />
    <MoodWeatherWidget pic="Cloudy" />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
