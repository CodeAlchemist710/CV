"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Certification } from "./types";

interface CertificationBadgeProps {
  certification: Certification;
  index: number;
}

export function CertificationBadge({ certification, index }: CertificationBadgeProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={() => setFlipped(!flipped)}
      className="relative h-48 cursor-pointer perspective-1000"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl p-5 flex flex-col items-center justify-center bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
            style={{ background: `${certification.color}20` }}
          >
            <Image src={certification.logo} alt={certification.issuer} width={40} height={40} unoptimized />
          </div>
          <h4 className="font-semibold text-center text-sm mb-1">{certification.name}</h4>
          <p className="text-xs text-secondary">{certification.issuer}</p>
          <div className="mt-2 px-2 py-1 rounded-full text-xs" style={{ background: `${certification.color}20`, color: certification.color }}>
            {certification.issueDate}
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl p-5 flex flex-col items-center justify-center bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="text-sm text-secondary mb-2">Issued: {certification.issueDate}</p>
          {certification.expiryDate && (
            <p className="text-sm text-secondary mb-3">Expires: {certification.expiryDate}</p>
          )}
          {certification.credentialUrl && (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Verify ↗
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
