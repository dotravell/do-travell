"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export function LogoCard() {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex h-full items-center justify-center">
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute size-[140%] bg-[conic-gradient(from_0deg,transparent,rgb(244_237_220/0.14),transparent_40%,rgb(169_196_191/0.12),transparent)]"
      />
      <motion.div
        animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[55%] max-w-[260px]"
      >
        <Image
          src="/logo.png"
          alt="do.travell"
          width={844}
          height={524}
          className="h-auto w-full"
        />
      </motion.div>
    </div>
  );
}