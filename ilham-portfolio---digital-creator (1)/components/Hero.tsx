
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden dark:mesh-gradient bg-slate-50 dark:bg-transparent">
      {/* Декоративные элементы свечения */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/10 blur-[100px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/10 blur-[120px] rounded-full animate-pulse delay-1000 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10 max-w-5xl"
      >
        <h1 className="font-unbounded font-black text-4xl md:text-6xl lg:text-8xl leading-[0.9] tracking-tighter mb-8 text-black dark:text-white uppercase">
          DIGITAL РЕШЕНИЯ <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-500">
            ДЛЯ РОСТА
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-base md:text-lg text-black/60 dark:text-white/60 font-medium mb-12 px-4 tracking-tight">
          Ильхам · 19 лет · Telegram-боты · Mini Apps · AI · Сайты · Воронки
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#projects" className="bg-black dark:bg-white text-white dark:text-black font-bold px-10 py-5 rounded-full hover:scale-105 active:scale-95 transition-all text-[10px] font-unbounded tracking-widest shadow-2xl shadow-blue-500/20">
            СМОТРЕТЬ КЕЙСЫ
          </a>
          <a href="#contact" className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-black/10 dark:border-white/10 text-black dark:text-white font-bold px-10 py-5 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 active:scale-95 transition-all text-[10px] tracking-widest uppercase font-unbounded">
            ОБСУДИТЬ ПРОЕКТ
          </a>
        </div>
      </motion.div>
      
      {/* Легкая сетка для ощущения "чертежа" */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
    </section>
  );
};

export default Hero;
