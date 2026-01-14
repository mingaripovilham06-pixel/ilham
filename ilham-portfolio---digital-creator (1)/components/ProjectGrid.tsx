
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { X, ExternalLink, Send, Zap, ChevronRight, Image as ImageIcon, Layout } from 'lucide-react';

const ProjectRow: React.FC<{ project: Project; onClick: () => void; index: number }> = ({ project, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative flex flex-col md:flex-row items-stretch gap-8 md:gap-14 py-12 md:py-16 border-b border-black/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-white/5 px-4 md:px-8 -mx-4 md:-mx-8 transition-all cursor-pointer rounded-3xl text-left"
      onClick={onClick}
    >
      <div className="w-full md:w-[40%] aspect-video md:aspect-[16/10] overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover grayscale opacity-80 dark:opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-blue-600/10 text-blue-600 dark:bg-white/5 dark:text-white/60 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full font-unbounded">
            {project.tag}
          </span>
          <span className="text-black/10 dark:text-white/10 text-xl font-unbounded font-black">0{index + 1}</span>
        </div>
        
        <h3 className="font-unbounded font-bold text-xl md:text-3xl mb-4 group-hover:text-blue-600 transition-colors tracking-tight text-black dark:text-white uppercase leading-tight">
          {project.title}
        </h3>
        
        <p className="text-black/50 dark:text-white/50 text-sm md:text-base mb-6 max-w-xl font-medium leading-relaxed font-inter">
          {project.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-black dark:text-white font-black text-xs uppercase tracking-[0.2em] group-hover:gap-6 transition-all font-unbounded">
          Подробнее <ChevronRight className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
};

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-white/80 dark:bg-black/95 backdrop-blur-xl" 
      />
      
      <motion.div
        layoutId={`project-${project.id}`}
        className="relative w-full max-w-5xl bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/20 rounded-full flex items-center justify-center transition-all"
        >
          <X className="text-black dark:text-white w-6 h-6" />
        </button>

        {/* Шапка модалки (главное фото) */}
        <div className="w-full md:w-[45%] h-[300px] md:h-auto overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="w-full md:w-[55%] p-8 md:p-16 flex flex-col">
          <div className="mb-8">
            <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-[10px] mb-4 block font-unbounded">{project.tag}</span>
            <h2 className="font-unbounded font-bold text-2xl md:text-4xl tracking-tight mb-6 text-black dark:text-white leading-tight uppercase">{project.title}</h2>
            <p className="text-black/70 dark:text-white/70 text-base md:text-lg leading-relaxed mb-8 font-medium font-inter">
              {project.fullDescription}
            </p>
          </div>

          {/* Галерея скриншотов (4 слота) */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Layout size={16} className="text-blue-600" />
                <h4 className="font-unbounded font-black text-[10px] uppercase tracking-[0.3em] text-black dark:text-white opacity-40">Скриншоты интерфейса</h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {project.gallery.map((img, i) => (
                  <div key={i} className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-black/5 dark:border-white/10 group/img relative">
                    <img 
                      src={img} 
                      alt={`Screenshot ${i+1}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                       <ImageIcon className="text-white/50 w-6 h-6" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-10">
            <h4 className="font-unbounded font-black text-[10px] uppercase tracking-[0.3em] mb-6 opacity-30 text-black dark:text-white">Что было сделано:</h4>
            <ul className="space-y-4 font-inter">
              {project.whatIDid.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-5 h-5 bg-blue-600/10 rounded-full flex items-center justify-center mt-1 shrink-0">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  </div>
                  <span className="text-black/90 dark:text-white/90 text-sm md:text-base font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.result && (
            <div className="mb-10">
              <div className="bg-blue-600/5 dark:bg-white/5 border border-blue-600/10 dark:border-white/10 p-8 rounded-[2rem] relative overflow-hidden group">
                <Zap className="absolute -right-4 -bottom-4 w-24 h-24 opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
                <h4 className="font-unbounded font-black text-[10px] uppercase tracking-[0.3em] mb-3 opacity-30 text-black dark:text-white">Результат:</h4>
                <p className="text-black/90 dark:text-white/90 text-base md:text-lg font-bold font-unbounded leading-tight">
                  {project.result}
                </p>
              </div>
            </div>
          )}

          <div className="mb-12">
            <h4 className="font-unbounded font-black text-[10px] uppercase tracking-[0.3em] mb-6 opacity-30 text-black dark:text-white">Стек технологий:</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span key={i} className="px-4 py-2 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-full text-[10px] font-black uppercase tracking-wider text-black/60 dark:text-white/60 font-unbounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto flex flex-wrap gap-4">
            {project.links?.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg font-unbounded ${
                  link.type === 'telegram' ? 'bg-[#229ED9] text-white' : 
                  'bg-black dark:bg-white text-white dark:text-black'
                }`}
              >
                {link.type === 'telegram' ? <Send className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectGrid: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-20 flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 font-black tracking-[0.4em] uppercase text-[10px] mb-4 font-unbounded"
          >
            WORK
          </motion.span>
          <h2 className="font-unbounded font-black text-5xl md:text-8xl tracking-tighter uppercase mb-6 text-black dark:text-white leading-[0.8]">ПРОЕКТЫ</h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full" />
        </div>

        <div className="flex flex-col">
          {PROJECTS.map((project, idx) => (
            <ProjectRow 
              key={project.id} 
              project={project} 
              index={idx} 
              onClick={() => setSelectedProject(project)} 
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectGrid;
