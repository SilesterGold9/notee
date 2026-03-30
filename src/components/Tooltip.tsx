import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Tooltip = ({ children, content, position = 'bottom' }: { children: React.ReactNode, content: string, position?: 'top' | 'bottom' | 'left' | 'right' }) => {
  const [show, setShow] = useState(false);
  
  // Delay tooltip to prevent flashing during quick mouse movements
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (show) {
      timer = setTimeout(() => setShow(true), 300);
    }
    return () => clearTimeout(timer);
  }, [show]);

  const positionClasses = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2'
  };

  const animationProps = {
    top: { initial: { opacity: 0, y: 5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 5 } },
    bottom: { initial: { opacity: 0, y: -5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -5 } },
    left: { initial: { opacity: 0, x: 5 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 5 } },
    right: { initial: { opacity: 0, x: -5 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -5 } }
  };

  return (
    <div 
      className="relative flex items-center justify-center" 
      onMouseEnter={() => setShow(true)} 
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.div 
            {...animationProps[position]}
            transition={{ duration: 0.15 }}
            className={`absolute ${positionClasses[position]} px-2.5 py-1.5 bg-[var(--text-main)] text-[var(--bg-primary)] text-[12px] rounded-lg whitespace-nowrap z-50 pointer-events-none font-semibold shadow-lg tracking-wide`}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
