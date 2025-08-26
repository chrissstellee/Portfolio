import { useState } from "react";
import { motion } from "motion/react";
function Navigation() {
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a className="nav-link" href="#home">
          Home
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#about">
          About
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#work">
          Work
        </a>
      </li>
      <li className="nav-li">
        <a className="nav-link" href="#contact">
          Contact
        </a>
      </li>
    </ul>
  );
}
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed left-1/2 top-6 z-20 -translate-x-1/2 flex justify-center w-auto">
  <div className="bg-primary/40 backdrop-blur-lg rounded-full px-8 py-4 shadow-lg flex items-center justify-center" style={{ minWidth: '250px' }}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden absolute left-4 top-1/2 -translate-y-1/2"
          style={{ zIndex: 2 }}
        >
          <img
            src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
            className="w-6 h-6"
            alt="toggle"
          />
        </button>
        <nav className="w-full flex justify-center">
          <Navigation />
        </nav>
      </div>
      {isOpen && (
        <motion.div
          className="absolute left-1/2 top-20 -translate-x-1/2 w-auto bg-primary/40 backdrop-blur-lg rounded-full px-8 py-6 shadow-lg text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxWidth: "90vw" }}
          transition={{ duration: 0.5 }}
        >
          <nav>
            <Navigation />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
