import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Pas de filtre ici, même à blur(0px) : il reste actif après l'animation, coûte un
// rendu complet à chaque image et décale les éléments fixes de la page.
const variants = {
  initial: {
    opacity: 0,
    y: 14,
    scale: 0.985,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 1.008,
  },
};

const reducedVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};

const PageTransition = ({ children }) => {
  const reduce = useReducedMotion();
  const v = reduce ? reducedVariants : variants;

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={v}
      transition={{
        duration: reduce ? 0.2 : 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full flex-grow flex flex-col isolate"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
