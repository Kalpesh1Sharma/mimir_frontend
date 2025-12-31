import { motion } from "framer-motion";

export default function TypingRune() {
  return (
    <motion.div
      className="typing"
      animate={{ opacity: [0.3, 0.9, 0.3] }}
      transition={{ repeat: Infinity, duration: 1.4 }}
    >
      ᚱ
    </motion.div>
  );
}
