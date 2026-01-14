
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const getIconColor = (idx: number) => {
    const colors = [
      'text-blue-500', 
      'text-purple-500', 
      'text-cyan-400', 
      'text-yellow-500', 
      'text-green-500', 
      'text-pink-500'
    ];
    return colors[idx % colors.length];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative group overflow-hidden border border-black/5 dark:border-white/5 p-6 md:p-8 rounded-[1.8rem] bg-zinc-50/40 dark:bg-white/[0.02] transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] flex flex-col h-full"
    >
      <div className={`absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-full bg-current ${getIconColor(index)}`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-8 flex justify-between items-start">
          <div className={`p-3 rounded-xl bg-white dark:bg-black/40 border border-black/5 dark:border-white/10 shadow-sm group-hover:scale-105 transition-transform duration-300 ${getIconColor(index)}`}>
            {React.cloneElement(service.icon as React.ReactElement, { size: 22 })}
          </div>
          <span className="text-[9px] font-black opacity-10 group-hover:opacity-20 transition-opacity font-unbounded uppercase tracking-widest">0{index + 1}</span>
        </div>

        <div>
          <h3 className="font-unbounded font-black text-base md:text-lg mb-3 uppercase tracking-tighter text-black dark:text-white leading-tight">
            {service.title}
          </h3>
          <p className="text-black/40 dark:text-white/40 text-xs md:text-[13px] leading-relaxed font-medium">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="what-i-do" className="py-20 md:py-24 px-4 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-start mb-14">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-blue-600 font-black tracking-[0.4em] uppercase text-[9px] mb-2 font-unbounded"
          >
            ЭКСПЕРТИЗА
          </motion.span>
          <h2 className="font-unbounded font-black text-3xl md:text-5xl tracking-tighter text-black dark:text-white uppercase leading-[0.95]">
            ЧТО Я ДЕЛАЮ
          </h2>
        </div>

        {/* Плотная и органичная сетка без лишних пробелов */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
