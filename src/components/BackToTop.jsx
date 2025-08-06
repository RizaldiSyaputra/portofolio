import { useState, useEffect } from "react";

const BackToTop = ({ theme }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-20 right-5 z-40 ${theme === 'dark' ? 'bg-violet-600 hover:bg-violet-700' : 'bg-violet-500 hover:bg-violet-600'} text-white p-3 rounded-full shadow-lg transition-all duration-300 transition-colors duration-500`}
          aria-label="Scroll to top"
        >
          <i className="ri-arrow-up-line text-2xl transition-colors duration-500"></i>
        </button>
      )}    
    </>
  );
};

export default BackToTop;
