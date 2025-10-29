"use client";
import { motion } from "framer-motion";
import { Code, Palette, Zap, Globe } from "lucide-react";
import { Github, Linkedin, Twitter } from "lucide-react";

const icons = [
  { icon: Code, label: "VS Code", color: "#007ACC" },
  { icon: Palette, label: "Design", color: "#7952B3" },
  { icon: Zap, label: "Performance", color: "#DD0031" },
  { icon: Globe, label: "Web", color: "#00D8FF" },
];

export default function OrbitingIcons() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="relative w-[500px] h-[500px] md:w-[600px] md:h-[600px] flex items-center justify-center">
        
        {/* Dashed orbit circle animation */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-dashed border-amber-700/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Secondary dashed circle (rotating opposite direction) */}
        <motion.div
          className="absolute inset-8 rounded-full border border-dashed border-purple-500/30"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbiting icons on the circle */}
        {icons.map((item, index) => {
          const angle = (index * 360) / icons.length;
          const radius = 200;
          
          return (
            <motion.div
              key={item.label}
              className="absolute z-20"
              style={{
                top: "40%",
                left: "40%",
                x: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`,
                y: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`,
                transform: "translate(-50%, -50%)",
              }}
              animate={{
                rotate: 360,
                scale: [1, 1.15, 1],
              }}
              transition={{
                rotate: {
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  delay: index * 0.3,
                },
              }}
              whileHover={{ scale: 1.3 }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer transition-all"
                style={{ backgroundColor: item.color }}
              >
                <item.icon className="w-7 h-7 text-white" />
              </div>
            </motion.div>
          );
        })}
        
        {/* Profile image in center with pulse animation */}
        <motion.div
          className="relative z-10 w-60 h-60 md:w-72 md:h-72 overflow-hidden border-4 border-white shadow-2xl rounded-full"
          animate={{
             scale: [1, 1.05, 1],
            boxShadow: [
              "0 20px 40px rgba(255, 255, 255, 0.1)",
              "0 20px 40px rgba(255, 255, 255, 0.2)",
              "0 20px 40px rgba(255, 255, 255, 0.1)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        ><img src="/assim4.png" 
        alt="Assim VS" 
        className="w-full h-full object-cover" />
         
        </motion.div>

        {/* Glowing particles around the image */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-blue-400"
            style={{
              top: `${70 + (i % 4) * 20}%`,
              left: `${40 + Math.floor(i / 4) * 60}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Social media icons below with enhanced animations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 flex gap-5"
      >
        <motion.a
          href=""
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 hover:border-blue-500 transition-all"
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Github className="w-6 h-6 text-white" />
        </motion.a>
        <motion.a
          href=""
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 hover:border-blue-400 transition-all"
          whileHover={{ scale: 1.15, rotate: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Linkedin className="w-6 h-6 text-white" />
        </motion.a>
        <motion.a
          href=""
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 hover:border-sky-400 transition-all"
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Twitter className="w-6 h-6 text-white" />
        </motion.a>
      </motion.div>
    </div>
  );
}
