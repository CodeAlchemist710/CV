"use client";

import { motion } from "framer-motion";
import { ContactForm } from "./ContactForm";
import { SocialLinks } from "./SocialLinks";
import { ContactInfo } from "./ContactInfo";
import { socialLinks } from "./types";

export function Contact() {
  return (
    <section id="contact" className="py-20 w-full flex flex-col items-center">
      
      {/* 1. Controlled Max Width */}
      <div className="w-full max-w-6xl px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Get In Touch
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Let&apos;s work together on your next project
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          // 2. Balanced Padding: Matches Education Card styling
          className="relative rounded-3xl p-6 md:p-10 bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none opacity-50 rounded-3xl" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Left Column: Form */}
            <div>
              {/* 3. Visual Alignment: Indented title */}
              <h3 className="font-display text-xl md:text-2xl font-bold mb-6 text-primary" style={{ marginLeft: '12px' }}>
                Send a Message
              </h3>
              <ContactForm />
            </div>

            {/* Right Column: Info & Social */}
            <div className="flex flex-col gap-10">
              
              {/* Info Section */}
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-6 text-primary" style={{ marginLeft: '12px' }}>
                  Contact Info
                </h3>
                <ContactInfo />
              </div>
              
              {/* Divider (visible on mobile/tablet to separate sections) */}
              <div className="w-full h-px bg-black/5 dark:bg-white/5 lg:hidden" />

              {/* Social Section */}
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-6 text-primary" style={{ marginLeft: '12px' }}>
                  Connect
                </h3>
                <SocialLinks links={socialLinks} />
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}