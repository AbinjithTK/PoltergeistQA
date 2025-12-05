import React from 'react';
import { motion } from 'framer-motion';
import { Ghost } from 'lucide-react';

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Ghost className="text-ghost-green" size={80} />
      </motion.div>
      <motion.p
        className="text-ghost-green text-xl font-semibold mt-6"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Summoning chaos...
      </motion.p>
      <p className="text-gray-500 text-sm mt-2">
        Running automated tests on your target
      </p>
    </div>
  );
};
