import { useState, useEffect } from "react";
import "./App.css";
import NavBar from "./pages/navBar";
import Home from "./pages/Home";

function App() {
  const [theme, setTheme] = useState("color");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "color" ? "bw" : "color"));

  return (
    <>
      <NavBar theme={theme} toggleTheme={toggleTheme} />
      <Home />
    </>
  );
}

export default App;
