"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const EDUCATION = [
  {
    school: "Yenepoya Deemed University",
    degree: "Undergraduate Degree",
    years: "2023–2026",
    status: "Present",
  },
  {
    school: "PRM HSS Panoor",
    degree: "12th Grade (Higher Secondary)",
    years: "2022–2023",
    status: "Completed",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education Journey</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0 space-y-12">
          {EDUCATION.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute top-0 -left-[11px] w-5 h-5 rounded-full bg-black border-4 border-purple-500" />
              
              <div className="glass-panel p-6 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <GraduationCap className="text-blue-400" size={20} />
                    {item.school}
                  </h3>
                  <span className="text-sm font-medium text-purple-400 mt-2 md:mt-0 bg-purple-400/10 px-3 py-1 rounded-full w-fit">
                    {item.years}
                  </span>
                </div>
                <p className="text-gray-400">{item.degree}</p>
                <div className="mt-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  {item.status}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
