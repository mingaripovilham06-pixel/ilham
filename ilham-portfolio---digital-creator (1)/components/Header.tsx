
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 py-8 flex items-center pointer-events-none">
      {/* Левая часть: Логотип с анимацией переворота */}
      <div className="flex-1 flex justify-start">
        <div 
          className="relative perspective-1000 cursor-pointer pointer-events-auto group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-11"
          >
            {/* Передняя сторона: ILHAM. */}
            <div 
              className="bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-black/5 dark:border-white/5 rounded-full px-6 h-full flex items-center justify-center shadow-sm dark:shadow-none transition-all group-hover:scale-105"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <span className="font-unbounded font-black text-sm tracking-tighter text-black dark:text-white uppercase whitespace-nowrap">
                ILHAM.
              </span>
            </div>

            {/* Задняя сторона: MINGARIPOV. (Стиль теперь идентичен передней стороне) */}
            <div 
              className="absolute inset-0 bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-black/5 dark:border-white/5 rounded-full px-6 h-full flex items-center justify-center shadow-sm dark:shadow-none"
              style={{ 
                backfaceVisibility: 'hidden', 
                transform: 'rotateY(180deg)' 
              }}
            >
              <span className="font-unbounded font-black text-[9px] md:text-[10px] tracking-tighter text-black dark:text-white uppercase whitespace-nowrap">
                MINGARIPOV.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Центральная часть: Навигация */}
      <div className="flex-none pointer-events-auto">
        <nav className="flex bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full px-8 py-3 gap-8 items-center shadow-xl dark:shadow-none transition-all hover:bg-white dark:hover:bg-black group">
          <a href="#projects" className="text-[10px] font-black text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-all uppercase tracking-[0.2em] font-unbounded">Проекты</a>
          <a href="#what-i-do" className="text-[10px] font-black text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-all uppercase tracking-[0.2em] font-unbounded">Услуги</a>
          <a href="#contact" className="text-[10px] font-black text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-all uppercase tracking-[0.2em] font-unbounded">Контакты</a>
        </nav>
      </div>

      {/* Правая часть: Переключатель темы и кнопка */}
      <div className="flex-1 flex justify-end gap-3 pointer-events-auto">
        <button 
          onClick={toggleTheme}
          className="bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-black/5 dark:border-white/5 w-11 h-11 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-white/10 transition-all shadow-sm dark:shadow-none"
          title="Сменить тему"
        >
          {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-600" />}
        </button>

        <a 
          href="https://t.me/ililmin" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-8 py-3 cursor-pointer transition-all hidden md:flex items-center shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] font-unbounded">Нанять</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
