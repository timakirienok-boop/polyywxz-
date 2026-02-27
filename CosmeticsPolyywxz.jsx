import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Flower2,
  Droplets,
  ShieldCheck,
  Sparkles,
  Star,
  Check,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  X,
  Sparkle,
  Wand2,
} from 'lucide-react';

const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const node = ref.current;
    if (!node) return;

    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
};

const formatNumber = (value) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace('.0', '')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace('.0', '')}K`;
  return `${value}`;
};

const AnimatedCounter = ({ target, suffix = '', inView, duration = 2000 }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const steps = 60;
    const intervalMs = Math.max(16, Math.floor(duration / steps));
    const increment = Math.max(1, Math.ceil(target / steps));

    const id = setInterval(() => {
      current = Math.min(target, current + increment);
      setValue(current);
      if (current >= target) clearInterval(id);
    }, intervalMs);

    return () => clearInterval(id);
  }, [inView, target, duration]);

  return (
    <span>
      {formatNumber(value)}
      {suffix}
    </span>
  );
};

const getInitials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

export default function PolyywxzCosmeticsLanding() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [billing, setBilling] = useState('monthly'); // 'monthly' | 'yearly'
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const { ref: heroRef } = useInView(0.1);
  const { ref: featuresRef, inView: featuresInView } = useInView(0.18);
  const { ref: statsRef, inView: statsInView } = useInView(0.22);
  const { ref: howItWorksRef, inView: howItWorksInView } = useInView(0.2);
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView(0.2);
  const { ref: pricingRef, inView: pricingInView } = useInView(0.2);
  const { ref: faqRef, inView: faqInView } = useInView(0.2);
  const { ref: ctaRef, inView: ctaInView } = useInView(0.2);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => setNavScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
    }
  };

  const pricingPlans = useMemo(() => {
    const base = [
      {
        name: 'Базовый',
        description: 'Чистый старт: сияние, тон и уход без лишнего.',
        monthly: 29,
        features: [
          '3 полноразмерных продукта',
          'Подбор оттенков под ваш тон',
          'Гайд по ритуалу на 7 дней',
          'Бесплатная доставка от 3 000 ₽',
        ],
        highlighted: false,
      },
      {
        name: 'Pro',
        description: 'Премиум-ритуал: больше активов, больше вау.',
        monthly: 59,
        features: [
          '6 премиум-продуктов',
          'Персональный beauty-консультант',
          'Ранний доступ к релизам polyywxz',
          'Подарки в каждом боксе',
        ],
        highlighted: true,
        badge: 'Популярный',
      },
      {
        name: 'Энтерпрайз',
        description: 'Для студий, визажистов и команд — на потоке.',
        monthly: 129,
        features: [
          'До 20 продуктов в месяц',
          'Кастом брендинг и упаковка',
          'Мастер-классы по запуску образов',
          'Приоритетная поддержка 24/7',
        ],
        highlighted: false,
      },
    ];

    return base.map((p) => ({
      ...p,
      yearly: Math.round(p.monthly * 12 * 0.8), // -20% скидка
    }));
  }, []);

  const testimonials = useMemo(
    () => [
      {
        name: 'Анна Петрова',
        role: 'Визажист, beauty-студия Glow',
        rating: 5,
        text: 'polyywxz — это когда текстуры ложатся как фильтр, но без ощущения «маски». Подбор реально попадает в мой стиль.',
        color: 'bg-pink-500',
      },
      {
        name: 'Мария Смирнова',
        role: 'Контент-креатор',
        rating: 5,
        text: 'Открываешь бокс — и будто распаковываешь moodboard. В кадре всё выглядит дорого, а на коже — ещё лучше.',
        color: 'bg-fuchsia-500',
      },
      {
        name: 'Екатерина Иванова',
        role: 'Маркетолог',
        rating: 4,
        text: 'Я стала чаще делать уход, потому что это реально приятно. Никаких «сложных схем» — всё красиво и понятно.',
        color: 'bg-rose-500',
      },
    ],
    []
  );

  const faqItems = useMemo(
    () => [
      {
        q: 'Как вы подбираете продукты под мой тип кожи?',
        a: 'Мы учитываем тип кожи, чувствительность, тон, предпочтения по текстурам и образ жизни. Далее алгоритм + команда beauty-экспертов polyywxz собирают бокс с балансом активов.',
      },
      {
        q: 'Можно ли заменить продукт, если оттенок не подошёл?',
        a: 'Да. В течение 14 дней оформим обмен (при сохранении товарного вида) или подберём альтернативу из линейки.',
      },
      {
        q: 'Это cruelty-free?',
        a: 'Да. Мы придерживаемся этичных стандартов: cruelty-free подход и тщательная проверка поставщиков.',
      },
      {
        q: 'Как часто выходят новые коллекции?',
        a: 'Каждый месяц — мини-дропы. Плюс лимитированные коллаборации несколько раз в год.',
      },
      {
        q: 'Можно ли поставить подписку на паузу?',
        a: 'Да, в любой момент. Вы управляете доставками и тарифом — без скрытых комиссий.',
      },
      {
        q: 'Что если у меня очень чувствительная кожа?',
        a: 'В анкете отметьте чувствительность — мы исключим потенциальные раздражители и предложим мягкие активы и текстуры.',
      },
    ],
    []
  );

  return (
    <>
      <style>{`
        :root {
          --bg-primary: #08080f;
          --accent-from: #ff6fb5;
          --accent-to: #a855f7;
          --accent-soft: rgba(255, 111, 181, 0.25);
          --card-bg: rgba(15, 23, 42, 0.72);
          --border: rgba(255, 255, 255, 0.12);
        }

        html { scroll-behavior: smooth; }

        .polyywxz-page {
          background:
            radial-gradient(circle at top left, rgba(255, 111, 181, 0.13), transparent 55%),
            radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.15), transparent 55%),
            var(--bg-primary);
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatBlob {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(0, -18px, 0) scale(1.05); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -10px, 0); }
        }

        @keyframes pulseSoft {
          0% { opacity: 0.55; }
          50% { opacity: 1; }
          100% { opacity: 0.55; }
        }

        .hero-fade-in {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeInUp 0.92s ease-out forwards;
        }
        .hero-fade-in-delay-1 { animation-delay: 0.12s; }
        .hero-fade-in-delay-2 { animation-delay: 0.22s; }
        .hero-fade-in-delay-3 { animation-delay: 0.34s; }

        .section-hidden { opacity: 0; transform: translateY(24px); }
        .section-visible { opacity: 1; transform: translateY(0); animation: fadeInUp 0.85s ease-out forwards; }

        .stagger-item { opacity: 0; transform: translateY(18px); }
        .stagger-in {
          opacity: 1;
          transform: translateY(0);
          animation: fadeInUp 0.75s ease-out forwards;
          animation-delay: var(--stagger-delay, 0ms);
        }

        .blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(34px);
          opacity: 0.84;
          mix-blend-mode: screen;
          animation: floatBlob 16s ease-in-out infinite, pulseSoft 6.5s ease-in-out infinite;
        }
        .blob-1 {
          background: radial-gradient(circle at 30% 20%, rgba(255, 111, 181, 0.92), transparent 55%);
        }
        .blob-2 {
          background: radial-gradient(circle at 70% 80%, rgba(168, 85, 247, 0.92), transparent 55%);
          animation-duration: 20s, 7.6s;
        }

        .particle-grid {
          position: absolute;
          inset: 0;
          opacity: 0.22;
          background-image:
            linear-gradient(to right, rgba(148, 163, 184, 0.09) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.065) 1px, transparent 1px);
          background-size: 32px 32px;
          mask-image: radial-gradient(circle at top, black, transparent 70%);
          pointer-events: none;
        }

        .floating-chip { animation: floatSlow 9s ease-in-out infinite; }
        .floating-chip:nth-child(2) { animation-duration: 11s; animation-delay: 0.4s; }
        .floating-chip:nth-child(3) { animation-duration: 13s; animation-delay: 0.9s; }

        .btn-primary {
          transition: transform 180ms ease, box-shadow 180ms ease, background-position 400ms ease, filter 220ms ease;
          background-image: linear-gradient(110deg, var(--accent-from), var(--accent-to));
          background-size: 200% 200%;
        }
        .btn-primary:hover {
          transform: scale(1.05) translateY(-1px);
          box-shadow: 0 0 30px rgba(255, 111, 181, 0.72);
          background-position: 100% 0%;
          filter: saturate(1.05);
        }

        .btn-ghost {
          transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background-color 180ms ease;
        }
        .btn-ghost:hover {
          transform: scale(1.05) translateY(-1px);
          box-shadow: 0 0 28px rgba(15, 23, 42, 0.85);
          border-color: rgba(248, 250, 252, 0.6);
          background-color: rgba(15, 23, 42, 0.75);
        }

        .card-glass {
          background:
            radial-gradient(circle at top left, rgba(255, 255, 255, 0.16), transparent 55%),
            radial-gradient(circle at bottom right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95));
          background-color: var(--card-bg);
          border: 1px solid var(--border);
          backdrop-filter: blur(22px);
        }

        .card-hover { transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease; }
        .card-hover:hover {
          transform: translateY(-4px) scale(1.03);
          border-color: rgba(255, 111, 181, 0.85);
          box-shadow: 0 0 40px rgba(255, 111, 181, 0.55);
        }

        .pricing-popular { box-shadow: 0 0 46px rgba(255, 111, 181, 0.78); }

        .nav-blur {
          backdrop-filter: blur(18px);
          background: radial-gradient(circle at top, rgba(15,23,42,0.96), rgba(10,10,15,0.94));
          border-bottom: 1px solid rgba(148, 163, 184, 0.3);
        }

        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 1.5px;
          background: linear-gradient(to right, var(--accent-from), var(--accent-to));
          transition: width 200ms ease;
        }
        .nav-link:hover::after { width: 100%; }

        .accordion-content { transition: max-height 280ms ease, opacity 220ms ease; }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="polyywxz-page min-h-screen text-slate-100">
        {/* Background blobs */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="particle-grid" />
          <div className="blob blob-1 -top-40 -left-32 h-80 w-80 md:h-[420px] md:w-[420px]" />
          <div className="blob blob-2 bottom-[-220px] right-[-120px] h-96 w-96 md:h-[460px] md:w-[460px]" />
        </div>

        {/* Navbar */}
        <header className="fixed inset-x-0 top-0 z-40">
          <div
            className={`mx-auto flex max-w-7xl items-center justify-between px-4 py-4 transition-all duration-500 sm:px-6 lg:px-8 ${
              navScrolled
                ? 'nav-blur shadow-[0_10px_45px_rgba(15,23,42,0.95)]'
                : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent'
            }`}
          >
            <button
              type="button"
              onClick={() => scrollToId('hero')}
              className="flex items-center gap-2 text-sm font-medium tracking-[0.22em] uppercase text-slate-100/90"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 shadow-[0_0_30px_rgba(255,111,181,0.8)]">
                <Sparkles className="h-5 w-5 text-slate-950" />
              </div>
              <span className="hidden text-xs sm:block">
                polyywxz <span className="text-slate-400">cosmetics</span>
              </span>
            </button>

            <nav className="hidden items-center gap-8 text-sm text-slate-300/90 md:flex">
              {[
                { id: 'features', label: 'Преимущества' },
                { id: 'stats', label: 'Цифры' },
                { id: 'how-it-works', label: 'Как это работает' },
                { id: 'testimonials', label: 'Отзывы' },
                { id: 'pricing', label: 'Цены' },
                { id: 'faq', label: 'FAQ' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className="nav-link text-xs font-medium uppercase tracking-[0.18em] text-slate-300/85 hover:text-slate-50"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToId('pricing')}
                className="hidden min-h-[44px] rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-50 hover:bg-white/10 md:inline-flex"
              >
                Тарифы
              </button>
              <button
                type="button"
                onClick={() => scrollToId('cta')}
                className="hidden min-h-[44px] btn-primary rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-[0_0_22px_rgba(255,111,181,0.7)] sm:px-5 sm:text-[11px] md:inline-flex"
              >
                Получить подбор
              </button>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-slate-100 md:hidden"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile drawer */}
          <div
            className={`fixed inset-x-0 top-0 z-30 transform bg-black/80 backdrop-blur-xl transition-transform duration-300 md:hidden ${
              mobileOpen ? 'translate-y-0' : '-translate-y-full'
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 pb-6 pt-20 sm:px-6">
              <div className="space-y-6 text-sm text-slate-200">
                {[
                  { id: 'features', label: 'Преимущества' },
                  { id: 'stats', label: 'Цифры' },
                  { id: 'how-it-works', label: 'Как это работает' },
                  { id: 'testimonials', label: 'Отзывы' },
                  { id: 'pricing', label: 'Цены' },
                  { id: 'faq', label: 'FAQ' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    className="block w-full text-left text-base font-medium uppercase tracking-[0.2em] text-slate-200"
                  >
                    {item.label}
                  </button>
                ))}

                <div className="mt-4 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToId('pricing')}
                    className="btn-ghost min-h-[44px] w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100"
                  >
                    Посмотреть тарифы
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId('cta')}
                    className="btn-primary min-h-[44px] w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-950"
                  >
                    Получить подбор
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="relative mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 md:pt-32 lg:px-8 lg:pt-36">
          {/* HERO */}
          <section id="hero" ref={heroRef} className="relative grid gap-12 pt-10 md:grid-cols-2 md:items-center lg:gap-16">
            <div className="hero-fade-in hero-fade-in-delay-1 flex flex-col gap-7 md:gap-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-slate-200/80 shadow-[0_0_28px_rgba(15,23,42,0.9)]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-from)]">
                  <Sparkle className="h-3 w-3" />
                </span>
                <span>Косметика от polyywxz</span>
              </div>

              <div className="space-y-4 md:space-y-5">
                <h1 className="bg-gradient-to-b from-slate-50 via-slate-100 to-slate-400 bg-clip-text text-4xl font-semibold leading-tight text-transparent sm:text-5xl md:text-6xl lg:text-[3.45rem] lg:leading-[1.02]">
                  <span className="block text-sm font-medium uppercase tracking-[0.5em] text-[var(--accent-from)]/80 sm:text-xs">
                    polyywxz
                  </span>
                  <span className="mt-3 block">
                    Сияние, которое
                    <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                      {' '}
                      выглядит как Dribbble.
                    </span>
                  </span>
                </h1>
                <p className="max-w-xl text-sm text-slate-300/85 sm:text-base">
                  Уход и декоративная косметика, собранные в персональный ритуал: чистые формулы, точные оттенки, эффект «glass skin» — без догадок и лишних шагов.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToId('pricing')}
                  className="btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-950"
                >
                  Выбрать свой бокс
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId('how-it-works')}
                  className="btn-ghost inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-black/30 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-100"
                >
                  Как это работает
                </button>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-5 text-xs text-slate-400 sm:text-[13px]">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900 bg-pink-500 text-[10px] font-semibold text-slate-950 shadow-[0_0_14px_rgba(255,111,181,0.9)]">
                      AP
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900 bg-fuchsia-500 text-[10px] font-semibold text-slate-950 shadow-[0_0_14px_rgba(217,70,239,0.9)]">
                      MS
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900 bg-rose-500 text-[10px] font-semibold text-slate-950 shadow-[0_0_14px_rgba(244,63,94,0.9)]">
                      ЕИ
                    </div>
                  </div>
                  <span className="font-medium text-slate-200">35K+</span>
                  <span className="text-slate-400">клиентов</span>
                </div>
                <div className="h-4 w-px bg-gradient-to-b from-slate-500/60 via-slate-700/70 to-slate-900/0" />
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-yellow-400/90" strokeWidth={1.2} fill="currentColor" />
                  ))}
                  <span className="ml-1 text-slate-300">4.9 / 5</span>
                  <span className="text-slate-500">по 12K+ отзывам</span>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hero-fade-in hero-fade-in-delay-2">
              <div className="relative mx-auto max-w-md rounded-[32px] border border-white/10 bg-gradient-to-b from-white/12 via-white/5 to-slate-950/60 p-5 shadow-[0_32px_120px_rgba(15,23,42,0.98)] backdrop-blur-2xl sm:p-6 md:max-w-none">
                <div className="absolute -left-10 top-10 hidden h-24 w-24 rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,111,181,0.4),transparent_55%)] shadow-[0_0_38px_rgba(255,111,181,0.7)] floating-chip md:block" />
                <div className="absolute -right-8 bottom-6 hidden h-20 w-20 rounded-full border border-white/10 bg-[radial-gradient(circle_at_70%_20%,rgba(168,85,247,0.5),transparent_55%)] shadow-[0_0_34px_rgba(168,85,247,0.7)] floating-chip md:block" />
                <div className="absolute inset-0 rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.52),transparent_55%)] opacity-30 mix-blend-screen" />

                <div className="relative space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400">
                        <Wand2 className="h-5 w-5 text-slate-950" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-900/70">GLASS RITUAL</p>
                        <p className="text-xs text-slate-700/80">Glow serum + velvet tint</p>
                      </div>
                    </div>
                    <div className="rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-slate-200">
                      Дроп месяца
                    </div>
                  </div>

                  <div className="mt-2 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <p className="text-xl font-semibold text-slate-900">
                        polyywxz <span className="text-[var(--accent-from)]">Glow &amp; Glass</span>
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        от <span className="text-slate-900">3 900 ₽</span>
                      </p>
                    </div>

                    <p className="text-xs text-slate-600">
                      Активы + блюр-текстуры для эффекта «только что из студии». Лёгкое сияние, мягкий финиш, комфорт на коже.
                    </p>

                    <div className="mt-2 grid grid-cols-2 gap-3 text-[11px] text-slate-700">
                      <div className="rounded-2xl bg-slate-50/70 p-3">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Для кожи</p>
                        <p>Нормальная, комбинированная, склонная к сухости.</p>
                      </div>
                      <div className="rounded-2xl bg-slate-50/70 p-3">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Эффект</p>
                        <p>Glass glow, выравнивание тона, мягкий блюр.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-slate-900/80 p-3 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-sky-300" />
                      <span>Чистые формулы без лишнего: комфорт и сияние.</span>
                    </div>
                    <ShieldCheck className="hidden h-4 w-4 text-emerald-400 sm:block" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section divider */}
          <div className="mt-20 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-from)]/60 to-transparent" />
            <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-300">
              polyywxz ritual
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-to)]/60 to-transparent" />
          </div>

          {/* FEATURES */}
          <section id="features" ref={featuresRef} className={`mt-16 space-y-10 ${featuresInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">Преимущества</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
                  Косметика, собранная так же тщательно,
                  <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                    {' '}
                    как ваш moodboard.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm text-slate-300/85">
                Данные, дерматология и эстетика в одном боксе: вы получаете ритуал, который выглядит роскошно и работает уверенно.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Sparkles className="h-5 w-5 text-pink-300" />,
                  title: 'Персональный beauty-match',
                  text: 'Подбор оттенков и активов под ваш тон, текстуру кожи и цели: glow, balance, blur.',
                },
                {
                  icon: <Droplets className="h-5 w-5 text-sky-300" />,
                  title: 'Чистые формулы',
                  text: 'Без «шумных» ингредиентов. Только то, что даёт результат и комфорт.',
                },
                {
                  icon: <ShieldCheck className="h-5 w-5 text-emerald-300" />,
                  title: 'Деликатно к коже',
                  text: 'Подход для чувствительной кожи: мягкие активы, понятные ритуалы, аккуратные текстуры.',
                },
                {
                  icon: <Flower2 className="h-5 w-5 text-rose-300" />,
                  title: 'Визуал-подход',
                  text: 'Упаковка и ощущения — как арт-объект. Это про «хочу держать в кадре».',
                },
                {
                  icon: <Wand2 className="h-5 w-5 text-fuchsia-300" />,
                  title: 'Дропы и лимитки',
                  text: 'Каждый месяц — новые релизы polyywxz и оттенки, которых нет в масс-маркете.',
                },
                {
                  icon: <Sparkles className="h-5 w-5 text-indigo-300" />,
                  title: 'Ритуал, а не рутина',
                  text: 'Гайды, чек-листы и «1 минута утром / 3 минуты вечером» — без перегруза.',
                },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className={`card-glass card-hover relative overflow-hidden rounded-3xl p-5 sm:p-6 stagger-item ${featuresInView ? 'stagger-in' : ''}`}
                  style={{ ['--stagger-delay']: `${idx * 90}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-white/[0.02] opacity-80" />
                  <div className="relative flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5">{item.icon}</div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400/80">0{idx + 1}</div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{item.title}</h3>
                      <p className="mt-2 text-xs text-slate-300/85 sm:text-sm">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* STATS */}
          <section id="stats" ref={statsRef} className={`mt-20 space-y-8 ${statsInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">Цифры</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">Красота, проверенная статистикой.</h2>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-from)]/40 to-[var(--accent-to)]/50" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Довольные клиенты', value: 35000, suffix: '+', hint: 'людей уже сделали polyywxz частью ритуала.' },
                { label: 'Удовлетворённость', value: 98, suffix: '%', hint: 'отмечают улучшение после 4 недель.' },
                { label: 'Средняя оценка', value: 49, suffix: '/5', hint: 'по отзывам на платформах и соцсетях.' },
                { label: 'Cruelty-free бренды', value: 120, suffix: '+', hint: 'в подборках и лимитированных дропах.' },
              ].map((s, idx) => (
                <div
                  key={s.label}
                  className={`card-glass rounded-3xl px-6 py-5 stagger-item ${statsInView ? 'stagger-in' : ''}`}
                  style={{ ['--stagger-delay']: `${idx * 110}ms` }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{s.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
                    <AnimatedCounter target={s.value} suffix={s.suffix} inView={statsInView} duration={2000} />
                  </p>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">{s.hint}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="how-it-works" ref={howItWorksRef} className={`mt-20 space-y-10 ${howItWorksInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">Как это работает</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
                  Три шага к вашему
                  <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                    {' '}
                    идеальному отражению.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm text-slate-300/85">Вы — задаёте стиль. Мы — делаем подбор и ритуал точными.</p>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-x-6 top-8 hidden h-0.5 bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 opacity-50 md:block" />
              <div className="grid gap-8 md:grid-cols-3">
                {[
                  {
                    title: 'Расскажите о коже и стиле',
                    text: 'Короткая анкета: тип кожи, тон, любимые финиши, ежедневный темп.',
                    icon: <Droplets className="h-4 w-4" />,
                  },
                  {
                    title: 'Мы собираем ваш бокс',
                    text: 'Алгоритм + beauty-эксперты polyywxz подбирают активы, оттенки и текстуры.',
                    icon: <Sparkles className="h-4 w-4" />,
                  },
                  {
                    title: 'Повторяйте ритуал',
                    text: 'Доставка каждый месяц, новые дропы и тонкие улучшения под сезон и цели.',
                    icon: <Flower2 className="h-4 w-4" />,
                  },
                ].map((step, idx) => (
                  <div
                    key={step.title}
                    className={`relative flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/40 p-5 card-hover stagger-item ${howItWorksInView ? 'stagger-in' : ''}`}
                    style={{ ['--stagger-delay']: `${idx * 120}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent-from)] to-[var(--accent-to)] text-slate-950 shadow-[0_0_22px_rgba(255,111,181,0.7)]">
                        <span className="text-xs font-semibold">0{idx + 1}</span>
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-white/5 text-[var(--accent-from)]">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{step.title}</h3>
                    <p className="text-xs text-slate-300/85 sm:text-sm">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section id="testimonials" ref={testimonialsRef} className={`mt-20 space-y-8 ${testimonialsInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">Отзывы</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
                  Люди, которые уже
                  <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                    {' '}
                    сияют с polyywxz.
                  </span>
                </h2>
              </div>
              <p className="max-w-lg text-sm text-slate-300/85">От студии до домашнего ухода — мы делаем ритуалы красивыми и понятными.</p>
            </div>

            <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {testimonials.map((t, idx) => (
                <div
                  key={t.name}
                  className={`card-glass card-hover flex min-w-[260px] flex-col justify-between rounded-3xl p-5 sm:p-6 stagger-item ${testimonialsInView ? 'stagger-in' : ''}`}
                  style={{ ['--stagger-delay']: `${idx * 120}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${t.color} text-xs font-semibold text-slate-950 shadow-[0_0_24px_rgba(255,111,181,0.8)]`}
                    >
                      {getInitials(t.name)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-50">{t.name}</p>
                      <p className="text-[11px] text-slate-400">{t.role}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < t.rating ? 'text-yellow-400' : 'text-slate-600'}`}
                        strokeWidth={1.3}
                        fill={i < t.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-slate-200/90">{t.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PRICING */}
          <section id="pricing" ref={pricingRef} className={`mt-20 space-y-8 ${pricingInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">Цены</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
                  Ритуал, который
                  <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                    {' '}
                    окупается
                  </span>{' '}
                  каждый день.
                </h2>
              </div>
              <div className="flex flex-col items-end gap-2 text-xs text-slate-300">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 p-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setBilling('monthly')}
                    className={`min-h-[36px] rounded-full px-3 py-1 font-semibold uppercase tracking-[0.2em] ${
                      billing === 'monthly' ? 'bg-white text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    Месяц
                  </button>
                  <button
                    type="button"
                    onClick={() => setBilling('yearly')}
                    className={`min-h-[36px] rounded-full px-3 py-1 font-semibold uppercase tracking-[0.2em] ${
                      billing === 'yearly'
                        ? 'bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-slate-950'
                        : 'text-slate-300'
                    }`}
                  >
                    Год
                  </button>
                </div>
                <p className="text-[11px] text-[var(--accent-from)]">
                  {billing === 'yearly' ? 'Скидка 20% при оплате за год.' : 'Отменить или изменить тариф можно в любой момент.'}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {pricingPlans.map((plan, idx) => {
                const price = billing === 'monthly' ? plan.monthly : plan.yearly;
                const per = billing === 'monthly' ? 'в месяц' : 'в год';
                return (
                  <div
                    key={plan.name}
                    className={`relative flex flex-col rounded-3xl border border-white/15 bg-black/40 p-5 card-hover stagger-item ${
                      pricingInView ? 'stagger-in' : ''
                    } ${
                      plan.highlighted
                        ? 'pricing-popular scale-[1.03] border-[var(--accent-from)] bg-gradient-to-b from-[var(--accent-from)]/20 via-black/70 to-black/90'
                        : ''
                    }`}
                    style={{ ['--stagger-delay']: `${idx * 110}ms` }}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-950 shadow-[0_0_24px_rgba(255,111,181,0.9)]">
                        {plan.badge}
                      </div>
                    )}
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-slate-50 sm:text-base">{plan.name}</h3>
                      <p className="mt-1 text-xs text-slate-300/85">{plan.description}</p>
                    </div>
                    <div className="mb-4 flex items-baseline gap-1">
                      <span className="text-3xl font-semibold text-slate-50 sm:text-4xl">{price.toLocaleString('ru-RU')} ₽</span>
                      <span className="text-xs text-slate-400">/ {per}</span>
                    </div>
                    <ul className="mb-5 space-y-2 text-xs text-slate-200 sm:text-sm">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 text-emerald-400" strokeWidth={2} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={`mt-auto inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] ${
                        plan.highlighted ? 'btn-primary bg-gradient-to-r from-white to-slate-100 text-slate-900' : 'btn-ghost border border-white/15 bg-white/5 text-slate-100'
                      }`}
                    >
                      Выбрать тариф
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" ref={faqRef} className={`mt-20 space-y-8 ${faqInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-from)]">FAQ</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
                  Вопросы, которые вы уже
                  <span className="bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 bg-clip-text text-transparent">
                    {' '}
                    хотели задать.
                  </span>
                </h2>
              </div>
              <p className="max-w-lg text-sm text-slate-300/85">Не нашли ответ? Напишите — подберём ритуал под вашу кожу и стиль.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="rounded-3xl border border-white/12 bg-black/40 p-4 sm:p-5">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-3 text-left"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span className="text-sm font-semibold text-slate-50 sm:text-base">{item.q}</span>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-slate-200 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={`accordion-content overflow-hidden text-xs text-slate-300/90 sm:text-sm ${
                        isOpen ? 'mt-3 max-h-40 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      {item.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* CTA BANNER */}
          <section id="cta" ref={ctaRef} className={`mt-20 ${ctaInView ? 'section-visible' : 'section-hidden'}`}>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400 p-[1px] shadow-[0_40px_120px_rgba(255,111,181,0.7)]">
              <div className="relative flex flex-col gap-8 rounded-[30px] bg-slate-950/95 px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between">
                <div className="absolute -left-24 top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)] blur-3xl opacity-80" />
                <div className="absolute -right-16 bottom-0 h-52 w-52 rounded-full bg-[radial-gradient(circle_at_70%_20%,rgba(252,211,77,0.55),transparent_55%)] blur-3xl opacity-60" />

                <div className="relative max-w-xl space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/90">Присоединяйтесь к polyywxz</p>
                  <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl lg:text-[2rem]">
                    Готовы к зеркалу, в котором хочется улыбаться каждый день?
                  </h2>
                  <p className="text-sm text-slate-200/90">
                    Оставьте почту — пришлём персональный мини-гайд и подборку продуктов под вашу кожу и стиль.
                  </p>
                </div>

                <form
                  className="relative z-10 mt-3 w-full max-w-md space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <input
                        type="email"
                        required
                        placeholder="Введите ваш email"
                        className="h-11 w-full rounded-full border border-white/30 bg-black/50 px-4 pr-10 text-sm text-slate-50 placeholder:text-slate-400 focus:border-white focus:outline-none focus:ring-0"
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">✦</span>
                    </div>
                    <button
                      type="submit"
                      className="btn-primary min-h-[44px] h-11 rounded-full px-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-950"
                    >
                      Получить гайд
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-200/80">Никакого спама. Только стильные письма и полезные инсайты.</p>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-black/80 pt-10 text-slate-300">
          <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-[1.6fr_3fr] md:gap-12">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-from)] via-[var(--accent-to)] to-sky-400">
                    <Sparkles className="h-5 w-5 text-slate-950" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-50">polyywxz cosmetics</p>
                    <p className="text-[11px] text-slate-400">Красота как эстетика, работающая на коже.</p>
                  </div>
                </div>
                <p className="mt-4 max-w-sm text-xs text-slate-400 sm:text-sm">
                  Мы создаём ритуалы, а не просто продукты. Подбор, который уважает кожу — и выглядит так, будто его рисовали для обложки.
                </p>
                <div className="mt-5 flex gap-3">
                  {[
                    { icon: <Github className="h-4 w-4" />, label: 'Github' },
                    { icon: <Twitter className="h-4 w-4" />, label: 'Twitter' },
                    { icon: <Linkedin className="h-4 w-4" />, label: 'LinkedIn' },
                    { icon: <Instagram className="h-4 w-4" />, label: 'Instagram' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 hover:border-[var(--accent-from)] hover:text-[var(--accent-from)]"
                      aria-label={s.label}
                    >
                      {s.icon}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 text-sm sm:grid-cols-2 md:grid-cols-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">Продукт</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-400">
                    <li>Бьюти-боксы</li>
                    <li>Подбор оттенков</li>
                    <li>Дропы и лимитки</li>
                    <li>Подарочные наборы</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">Компания</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-400">
                    <li>О бренде</li>
                    <li>Команда</li>
                    <li>Партнёрство</li>
                    <li>Вакансии</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">Поддержка</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-400">
                    <li>Центр помощи</li>
                    <li>Контакты</li>
                    <li>Доставка и возврат</li>
                    <li>Статус заказа</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">Право</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-400">
                    <li>Конфиденциальность</li>
                    <li>Условия</li>
                    <li>Cookies</li>
                    <li>Лицензии</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-slate-500 sm:flex-row">
              <p>© {new Date().getFullYear()} polyywxz cosmetics. Все права защищены.</p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-slate-500">Создано, чтобы кожа сияла.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

