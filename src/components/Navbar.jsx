import { useState, useEffect } from "react";

const navbar = ({ theme, toggleTheme }) => {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className="navbar py-7 flex items-center justify-between">
      <div className="logo">
        <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'bg-white text-black' : 'bg-transparent text-black'} p-1 md:bg-transparent ${theme === 'dark' ? 'md:text-white' : 'md:text-black'} transition-colors duration-500`}>
          Portofolio
        </h1>
      </div>
      <ul
        className={`menu flex items-center sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:-translate-x-0 md:opacity-100 ${theme === 'dark' ? 'bg-white/30' : 'bg-black/30'} backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none z-40 ${active ? "top-0 opacity-100" : "-top-10 opacity-0"} transition-colors duration-500`}
      >
        <li>
          <a href="#home" className={`sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500`}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" className={`sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500`}>
            About
          </a>
        </li>
        <li>
          <a href="#tools" className={`sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500`}>
            Tools
          </a>
        </li>
        <li>
          <a href="#project" className={`sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500`}>
            Project
          </a>
        </li>
        <li>
          <a href="#contact" className={`sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500`}>
            Contact
          </a>
        </li>
        <li>
          <button onClick={toggleTheme} className={`relative sm:text-lg text-base font-medium ${theme === 'dark' ? 'text-white' : 'text-black'} transition-colors duration-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full`}>
            {theme === 'dark' ? <i className="ri-sun-line"></i> : <i className="ri-moon-line"></i>}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default navbar;
