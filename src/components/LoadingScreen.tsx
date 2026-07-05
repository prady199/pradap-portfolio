import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.2 } }}
          className="fixed inset-0 z-[200] bg-void flex items-center justify-center"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 origin-left bg-void"
          />
          <div className="relative flex flex-col items-center gap-4">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ duration: 0.8 }}
              className="font-display font-bold text-2xl text-gradient"
            >
              PRADAP.S
            </motion.span>
            <motion.div className="w-40 h-px bg-line overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-blue-light to-cyan-glow"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
