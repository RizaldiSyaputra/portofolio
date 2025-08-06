import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PreLoader from "./components/PreLoader.jsx";
import BackToTop from "./components/BackToTop.jsx";
import 'remixicon/fonts/remixicon.css';
import 'animate.css';
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init();

const Main = () => {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <StrictMode>
      <PreLoader theme={theme} />
      <BackToTop theme={theme} />
      <div className="container mx-auto px-4">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <App theme={theme} />
        <Footer />
      </div>
    </StrictMode>
  );
};

createRoot(document.getElementById("root")).render(<Main />);
