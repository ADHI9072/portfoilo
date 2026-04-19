"use client";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Activity } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto glass-panel rounded-3xl overflow-hidden group"
        >
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold mb-4">
                <Activity size={18} />
                IoT & Hardware Integration
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Water Quality Monitoring System</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                A system designed to detect harmful or unclear water that can cause diseases. It continuously monitors water quality using sensors and alerts users through a built-in buzzer when unsafe conditions are detected, ensuring health and safety.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {["C++", "HTML", "CSS", "Microcontrollers"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-gray-300 border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors">
                  <GitBranch size={16} /> GitHub
                </a>
                <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-xl glass-panel text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
            
            <div className="md:w-1/2 relative min-h-[300px] bg-gradient-to-br from-blue-900/40 to-purple-900/40 border-l border-white/10 flex items-center justify-center overflow-hidden">
               {/* Abstract project visualization */}
               <img src="/profile.png" alt="Smart Water Quality Monitoring" className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
               <Activity className="w-24 h-24 text-blue-400/50 z-10 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
