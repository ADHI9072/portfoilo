"use client";
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Terminal } from "lucide-react";

const CARDS = [
  {
    icon: <Code2 className="w-8 h-8 text-blue-400" />,
    title: "Software Dev",
    description: "Strong foundation in building robust backends and efficient algorithms.",
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-purple-400" />,
    title: "Smart Systems",
    description: "Focus on designing intelligent systems aimed at solving real-world challenges.",
  },
  {
    icon: <Terminal className="w-8 h-8 text-pink-400" />,
    title: "Problem Solver",
    description: "Analytical mindset equipped to debug, optimize, and scale complex applications.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Passionate Python Developer focused on building intelligent and efficient systems. Strong foundation in both software and frontend technologies with a problem-solving mindset. I thrive in environments where creativity meets technical challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CARDS.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:bg-white/10 transition-colors group"
            >
              <div className="mb-4 bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
