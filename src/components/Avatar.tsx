"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Avatar({ role }: { role: "user" | "mimir" }) {
  const src =
    role === "user"
      ? "/avatars/kratos.png"
      : "/avatars/mimir.png";

  return (
    <motion.div
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Image
        src={src}
        alt={role}
        width={36}
        height={36}
        style={{ borderRadius: "50%" }}
      />
    </motion.div>
  );
}
