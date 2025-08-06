const Footer = () => {
  return (
    <div className="py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center border-t border-zinc-300 dark:border-zinc-700">
      <h1 className="text-base font-bold text-zinc-800 dark:text-zinc-200 transition-colors duration-500">
        © 2025 Rizaldi Syaputra
      </h1>
      <div className="flex items-center gap-5">
        <a
          href="https://github.com/RizaldiSyaputra"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <i className="ri-github-fill ri-2x text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors duration-200"></i>
        </a>
        <a
          href="https://wa.me/6282169049882"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <i className="ri-whatsapp-fill ri-2x text-green-600 hover:text-green-700 transition-colors duration-200"></i>
        </a>
        <a
          href="https://www.instagram.com/rizaldi.syaputra_/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <i className="ri-instagram-fill ri-2x text-pink-500 hover:text-pink-600 transition-colors duration-200"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/rizaldi-syaputra-5056992b2/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i className="ri-linkedin-fill ri-2x text-blue-600 hover:text-blue-700 transition-colors duration-200"></i>
        </a>
      </div>
    </div>
  );
};

export default Footer;
