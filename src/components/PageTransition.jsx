import React from "react";
import { motion } from "framer-motion";

const PageTransition = ({ children }) => (
  <motion.div
    animate={{ opacity: 1, y: 0, scale: 1 }}
    initial={{ opacity: 0, y: 24, scale: 0.985 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default PageTransition;
