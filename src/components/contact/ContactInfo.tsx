"use client";

import { motion } from "framer-motion";
import { contactInfo } from "./types";

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-4">
      {/* Email Card */}
      <a 
        href={`mailto:${contactInfo.email}`}
        className="group flex items-center gap-5 p-5 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-white/10"
      >
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-xl group-hover:scale-110 transition-transform duration-300">
          📧
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-secondary font-semibold mb-0.5">Email</p>
          <p className="font-medium text-foreground">{contactInfo.email}</p>
        </div>
      </a>

      {/* Location Card */}
      <div className="group flex items-center gap-5 p-5 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-sm">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-xl group-hover:scale-110 transition-transform duration-300">
          📍
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-secondary font-semibold mb-0.5">Location</p>
          <p className="font-medium text-foreground">{contactInfo.location}</p>
        </div>
      </div>
      
      {/* Availability Status */}
      <div className="group flex items-center gap-5 p-5 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-sm">
        <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${contactInfo.availability ? "bg-green-500/10" : "bg-red-500/10"}`}>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-3 h-3 rounded-full ${contactInfo.availability ? "bg-green-500" : "bg-red-500"}`}
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-secondary font-semibold mb-0.5">Status</p>
          <p className={`font-medium ${contactInfo.availability ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
            {contactInfo.availability ? "Available for work" : "Currently unavailable"}
          </p>
        </div>
      </div>
    </div>
  );
}