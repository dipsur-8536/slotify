import React from 'react';
import { motion } from 'framer-motion';

const AnimatedCard = ({ 
  children, 
  className = '', 
  glass = false,
  delay = 0,
  ...props 
}) => {
  const baseClasses = 'rounded-2xl overflow-hidden';
  const styleClasses = glass 
    ? 'glass backdrop-blur-sm' 
    : 'bg-white dark:bg-gray-800 shadow-md';
  
  const classes = `${baseClasses} ${styleClasses} ${className}`;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={classes}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;