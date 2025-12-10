"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactSchema, ContactFormData } from "./types";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors }, watch } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const message = watch("message") || "";
  const charCount = message.length;
  const progress = Math.min((charCount / 500) * 100, 100);
  const circumference = 2 * Math.PI * 10; // r=10

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  // Styles matched to ContactInfo cards
  const inputClass = "w-full px-5 py-4 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 outline-none focus:border-primary/50 focus:bg-white/60 dark:focus:bg-white/10 transition-all placeholder:text-secondary/50 text-foreground";
  const labelClass = "block text-xs font-semibold text-secondary uppercase tracking-wider mb-2.5 ml-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      
      {/* Name Input */}
      <div>
        <label className={labelClass}>Name</label>
        <div className="relative">
          <input 
            {...register("name")} 
            className={inputClass} 
            placeholder="John Doe" 
          />
        </div>
        {errors.name && <p className="text-red-500 text-xs mt-2 ml-1 font-medium">{errors.name.message}</p>}
      </div>

      {/* Email Input */}
      <div>
        <label className={labelClass}>Email</label>
        <div className="relative">
          <input 
            {...register("email")} 
            type="email" 
            className={inputClass} 
            placeholder="john@example.com" 
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs mt-2 ml-1 font-medium">{errors.email.message}</p>}
      </div>

      {/* Message Input */}
      <div>
        <div className="flex justify-between items-end mb-2.5 ml-1">
          <label className="text-xs font-semibold text-secondary uppercase tracking-wider">Message</label>
        </div>
        
        <div className="relative">
          <textarea 
            {...register("message")} 
            className={`${inputClass} resize-none h-40 pb-10`} 
            placeholder="Tell me about your project..." 
          />
          
          {/* Character Counter & Progress Circle */}
          <div className="absolute right-4 bottom-4 flex items-center gap-3 px-2 py-1 rounded-lg bg-white/30 dark:bg-black/20 backdrop-blur-sm pointer-events-none">
            <span className="text-[10px] font-medium text-secondary">{charCount}/500</span>
            <svg width="20" height="20" className="-rotate-90">
              <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="text-black/5 dark:text-white/10" />
              <circle 
                cx="10" 
                cy="10" 
                r="8" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeDasharray={circumference} 
                strokeDashoffset={circumference - (progress / 100) * circumference} 
                className={`transition-all duration-300 ${charCount > 500 ? "text-red-500" : "text-primary"}`} 
              />
            </svg>
          </div>
        </div>
        {errors.message && <p className="text-red-500 text-xs mt-2 ml-1 font-medium">{errors.message.message}</p>}
      </div>
      
      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={status === "loading"}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-wide transition-all shadow-lg ${
          status === "success" ? "bg-green-500 text-white shadow-green-500/20" :
          status === "error" ? "bg-red-500 text-white shadow-red-500/20" :
          "bg-foreground text-background hover:bg-foreground/90 shadow-black/5 dark:shadow-white/5"
        }`}
      >
        {status === "loading" ? (
          <div className="flex items-center justify-center gap-2">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }} 
              className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            />
            <span>Sending...</span>
          </div>
        ) : status === "success" ? (
          <span className="flex items-center justify-center gap-2">Message Sent <span className="text-lg">✓</span></span>
        ) : status === "error" ? (
          "Error. Try again"
        ) : (
          "Send Message"
        )}
      </motion.button>
    </form>
  );
}