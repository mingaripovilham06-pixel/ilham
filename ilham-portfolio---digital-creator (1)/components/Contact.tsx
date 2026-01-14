
import React from 'react';
import { Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden bg-white dark:bg-[#050505] transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-unbounded font-black text-5xl md:text-8xl lg:text-9xl tracking-tighter uppercase mb-12 leading-[0.9] text-black dark:text-white">
          ЕСТЬ ИДЕЯ? <br /> ОБСУДИМ.
        </h2>
        
        <p className="text-xl md:text-2xl text-black/60 dark:text-white/60 mb-20 max-w-2xl mx-auto font-medium px-4 tracking-tight">
          Я всегда открыт к новым сложным задачам и интересным продуктам. Напиши мне в удобном мессенджере.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 max-w-3xl mx-auto">
          <a 
            href="https://t.me/ililmin" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 p-12 rounded-[3rem] flex flex-col items-center hover:bg-white dark:hover:bg-zinc-800 transition-all group shadow-sm hover:shadow-2xl dark:shadow-none"
          >
            <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Send className="w-10 h-10 text-blue-500" />
            </div>
            <span className="font-unbounded font-black text-xl mb-2 uppercase text-black dark:text-white tracking-tighter">Telegram</span>
            <span className="text-black/40 dark:text-white/40 text-sm font-bold">@ililmin</span>
          </a>
          <a 
            href="https://wa.me/79393042425" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 p-12 rounded-[3rem] flex flex-col items-center hover:bg-white dark:hover:bg-zinc-800 transition-all group shadow-sm hover:shadow-2xl dark:shadow-none"
          >
            <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-10 h-10 text-green-500" />
            </div>
            <span className="font-unbounded font-black text-xl mb-2 uppercase text-black dark:text-white tracking-tighter">WhatsApp</span>
            <span className="text-black/40 dark:text-white/40 text-sm font-bold">+7 (939) 304-24-25</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
