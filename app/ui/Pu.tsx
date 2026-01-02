'use client';

import { motion, AnimatePresence } from 'framer-motion';

type ModalProps={
   open: boolean;
    onClose:()=>void;
    children: React.ReactNode;
}

export default function ModalPU({open,children, onClose }:ModalProps) {
  return (
    <AnimatePresence>
     ({open && 
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed w-full inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className=" rounded-xl shadow-xl min-w-[800px] max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
})
    </AnimatePresence>
  );
}
