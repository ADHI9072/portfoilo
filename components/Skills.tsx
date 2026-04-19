"use client";
import { motion } from "framer-motion";

const SKILLS = [
  { name: "Python", color: "from-blue-500 to-yellow-500" },
  { name: "C++", color: "from-blue-600 to-blue-400" },
  { name: "HTML", color: "from-orange-500 to-red-500" },
  { name: "CSS", color: "from-blue-400 to-blue-500" },
  { name: "React JS", color: "from-cyan-400 to-blue-500" },
  { name: "Tailwind CSS", color: "from-teal-400 to-cyan-500" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass-panel aspect-square rounded-2xl flex flex-col items-center justify-center p-6 gap-4 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${skill.color} p-[1px]`}>
                <div className="w-full h-full bg-black/80 rounded-full flex items-center justify-center text-xl font-bold">
                  {skill.name[0]}
                </div>
              </div>
              <span className="font-medium text-sm text-gray-300">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
