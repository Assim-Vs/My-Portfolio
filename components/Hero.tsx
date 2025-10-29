"use client";
import { motion } from "framer-motion";
import OrbitingIcons from "./OrbitingIcons";
import { Download } from "lucide-react"; // 🆕 Import icon

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="text-[15rem] md:text-[20rem] font-bold opacity-5 select-none"
          style={{ fontFamily: "cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          transition={{ duration: 2 }}
        >
          Assim
        </motion.div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 md:py-32 flex-1 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">

          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-purple-400 text-sm md:text-base mb-4 italic font-medium"
            >
              Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              👋 I'm Assim
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
            >
              A passionate Computer Science graduate and Python developer exploring the world of
              web development and creative coding. I build modern, efficient, and scalable
              applications with cutting-edge technologies.
            </motion.p>

            {/* Buttons section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-coral-500 hover:bg-coral-600 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
                style={{ backgroundColor: "#FF6B6B" }}
              >
                Contact me
              </a>

              {/* 🆕 Resume Download Button */}
              <a
                
               href="/Assim_Resume.pdf"   // ✅ remove "public/"
               download
               className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
               <Download className="w-5 h-5" />
                Download Resume
             

              </a>
            </motion.div>
          </motion.div>

          {/* Right side - Profile with orbiting icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 md:order-2 flex justify-center md:justify-end"
          >
            <OrbitingIcons />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
