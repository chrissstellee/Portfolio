import { useState, useEffect } from "react";
import { motion } from "motion/react";

const HeroText = () => {
  const words = ["Secure", "Modern", "Scalable"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };
  // Typing animation for 'UI/UX Designer'
  const typingText = "Backend Developer and Aspiring Blockchain Developer";
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    let direction = "forward";
    let timeout;
    function typeLoop() {
      if (direction === "forward") {
        setTyped(typingText.slice(0, i + 1));
        i++;
        if (i === typingText.length) {
          direction = "backward";
          timeout = setTimeout(typeLoop, 1200); // pause before erasing
          return;
        }
      } else {
        setTyped(typingText.slice(0, i - 1));
        i--;
        if (i === 0) {
          direction = "forward";
          timeout = setTimeout(typeLoop, 400); // pause before typing again
          return;
        }
      }
      timeout = setTimeout(typeLoop, 80);
    }
    typeLoop();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="z-10 mt-20 md:mt-40 text-center rounded-3xl bg-clip-text flex flex-col items-center justify-center">
      <h1
        className="text-5xl md:text-7xl font-black text-white mb-4"
      >
        Carts Here!
      </h1>
      <p
        className="text-3xl md:text-4xl font-semibold text-neutral-300 mb-6"
      >
        Your <span style={{ whiteSpace: "pre" }}>{typed}<span className="animate-pulse">|</span></span>
      </p>
      <p
        className="max-w-2xl text-lg md:text-2xl text-neutral-300 font-medium mx-auto"
      >
        I design clean, modern, and user-friendly interfaces that help businesses stand out and convert more users. From landing pages to full mobile apps, I turn ideas into pixel-perfect designs—fast.
      </p>
    </div>
  );
};

export default HeroText;
