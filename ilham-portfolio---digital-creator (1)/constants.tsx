
import React from 'react';
import { Project, Service } from './types';
import { Bot, AppWindow, Zap, Globe, Share2, Sparkles } from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: 'mustup-tma',
    title: 'Telegram Mini App — MustUp',
    tag: 'Mini App · Telegram',
    shortDescription: 'Трекер задач и привычек, работающий как полноценное приложение внутри мессенджера.',
    fullDescription: 'MustUp — это экосистема для продуктивности. Продукт позволяет пользователям управлять задачами, отслеживать привычки и контролировать финансы, не выходя из Telegram.',
    whatIDid: [
      'UX/UI дизайн интерфейса Mini App',
      'Разработка фронтенда на React',
      'Интеграция с Telegram Web App API',
      'Система графиков и аналитики данных'
    ],
    result: 'Полноценный SaaS-продукт внутри Telegram, заменяющий 3 отдельных приложения.',
    technologies: ['React', 'TypeScript', 'Framer Motion', 'TMA SDK', 'Node.js'],
    // ГЛАВНОЕ ФОТО (Карточка и шапка модалки)
    imageUrl: 'https://i.postimg.cc/gLyWwyLq/Bez-nazvania-2.png',
    // ГАЛЕРЕЯ (4 дополнительных скриншота)
    gallery: [
      'https://i.postimg.cc/4HvgKvHv/Bez-nazvania-1.png', // Скриншот 1
      'https://i.postimg.cc/gLyWwyLq/Bez-nazvania-2.png', // Скриншот 2
      'https://i.postimg.cc/QKg3BgKm/Bez-nazvania-3.png', // Скриншот 3
      'https://i.postimg.cc/n9KJsK9j/Bez-nazvania-4.png'  // Скриншот 4
    ],
    links: [
      { label: 'Открыть Mini App', url: 'https://t.me/MustApbot', type: 'telegram' }
    ]
  },
  {
    id: 'mustup-funnel',
    title: 'MustUp — Воронка продаж',
    tag: 'Telegram · Воронка',
    shortDescription: 'Автоматизированная система продаж цифровых продуктов через Telegram.',
    fullDescription: 'Трафик из Instagram, YouTube и TikTok прогревается через бота и конвертируется в продажи по подписке.',
    whatIDid: [
      'Telegram-бот с логикой прогрева',
      'Интеграция платежных систем',
      'Автоматизация выдачи доступа'
    ],
    result: 'Рабочая система продаж с минимальным участием человека.',
    technologies: ['Python', 'Aiogram', 'API Интеграции'],
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=400', // Скриншот 1
      'https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=400', // Скриншот 2
      'https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=400', // Скриншот 3
      'https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=400'  // Скриншот 4
    ],
    links: [
      { label: 'Попробовать', url: 'https://t.me/mustupsbot', type: 'telegram' }
    ]
  },
  {
    id: 'pvz-bot',
    title: 'ПВЗ Automation Bot',
    tag: 'Telegram · Автоматизация',
    shortDescription: 'Бот для автоматизации учета смен и отчетности в пунктах выдачи заказов.',
    fullDescription: 'Инструмент, используемый сотрудниками ПВЗ для контроля рабочих процессов и генерации отчетов для владельцев.',
    whatIDid: [
      'Учет рабочих смен и перерывов',
      'Автоматизация отчетности',
      'Система уведомлений для персонала'
    ],
    result: 'Реальный продукт, упрощающий жизнь владельцам ПВЗ.',
    technologies: ['Node.js', 'Telegraf', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=400', // Скриншот 1
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=400', // Скриншот 2
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=400', // Скриншот 3
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=400'  // Скриншот 4
    ],
    links: [
      { label: 'Перейти в Telegram', url: 'https://t.me/OnePvzBot', type: 'telegram' }
    ]
  },
  {
    id: 'pvz-landing',
    title: 'ПВЗ-Контроль — Landing',
    tag: 'Website · Landing',
    shortDescription: 'Современный сайт для продвижения системы автоматизации ПВЗ.',
    fullDescription: 'Профессиональный лендинг с описанием преимуществ бота и тарифами на использование.',
    whatIDid: [
      'Дизайн и разработка сайта',
      'Адаптивная верстка',
      'Интеграция форм обратной связи'
    ],
    result: 'Визитная карточка продукта, генерирующая лиды.',
    technologies: ['React', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400', // Скриншот 1
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400', // Скриншот 2
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400', // Скриншот 3
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400'  // Скриншот 4
    ],
    links: [
      { label: 'Открыть сайт', url: 'https://pvz1.netlify.app', type: 'web' }
    ]
  },
  {
    id: 'youtube-viral',
    title: 'YouTube AI Strategy',
    tag: 'YouTube · AI',
    shortDescription: 'Создание вирального контента с использованием нейросетей.',
    fullDescription: 'Методология создания видео, набирающих миллионы просмотров благодаря AI-оптимизации.',
    whatIDid: [
      'Разработка контент-стратегии',
      'Автоматизация монтажа через AI',
      'Анализ алгоритмов YouTube'
    ],
    result: 'Каналы с миллионными охватами и высокой вовлеченностью.',
    technologies: ['ChatGPT', 'Midjourney', 'Video AI'],
    imageUrl: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=400', // Скриншот 1
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=400', // Скриншот 2
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=400', // Скриншот 3
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=400'  // Скриншот 4
    ],
    links: [
      { label: 'Обсудить', url: 'https://t.me/ililmin', type: 'web' }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Telegram Bots',
    description: 'Разработка ботов любой сложности: от визиток до ERP-систем.',
    icon: <Bot className="w-6 h-6 text-blue-500" />
  },
  {
    title: 'Telegram Mini Apps',
    description: 'Создание Web-приложений, работающих прямо внутри Telegram.',
    icon: <AppWindow className="w-6 h-6 text-purple-500" />
  },
  {
    title: 'Веб-сайты',
    description: 'Лендинги и сервисы с фокусом на UX/UI и конверсию.',
    icon: <Globe className="w-6 h-6 text-cyan-400" />
  },
  {
    title: 'AI и воронки',
    description: 'Автоматизация продаж с помощью нейросетей и GPT.',
    icon: <Zap className="w-6 h-6 text-yellow-500" />
  },
  {
    title: 'Соцсети',
    description: 'Стратегия контента и автоматизация продвижения.',
    icon: <Share2 className="w-6 h-6 text-green-500" />
  },
  {
    title: 'AI контент',
    description: 'Генерация профессиональных фото и видео через AI.',
    icon: <Sparkles className="w-6 h-6 text-pink-500" />
  }
];

export const SKILLS = [
  'Python', 'Node.js', 'React', 'TypeScript', 'Web Design', 'Telegram API', 'OpenAI', 'Midjourney', 'Sales Funnels', 'YouTube Strategy'
];
