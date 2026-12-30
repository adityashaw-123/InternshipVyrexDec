import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';

const FEATURES = [
  {
    title: 'Mobile-First Hamburger Menu',
    description:
      'Below the md breakpoint (768px), navigation collapses into a smooth slide-down drawer with a backdrop overlay and morphing icon.',
    tag: 'Responsive',
  },
  {
    title: 'Adaptive Dropdown & Accordion',
    description:
      'The Solutions menu renders as a floating panel on desktop and automatically converts into an expandable accordion on mobile.',
    tag: 'Multi-level',
  },
  {
    title: 'Sticky Glass Header',
    description:
      'Transitions cleanly into a frosted backdrop-blur bar with a subtle border and shadow as soon as you begin scrolling.',
    tag: 'Scroll UI',
  },
  {
    title: 'Accessible by Default',
    description:
      'Built with semantic landmarks, aria-expanded states, Escape key dismissal, inert hidden drawers, focus rings, and scroll locking.',
    tag: 'A11y',
  },
];

const SOLUTIONS = [
  {
    id: 'solutions-design',
    label: 'Design Systems',
    headline: 'Consistent spacing, color, and motion primitives.',
    copy: 'Every link, dropdown item, and button shares harmonized Tailwind CSS tokens so the header scales effortlessly across screen sizes.',
  },
  {
    id: 'solutions-dev',
    label: 'Developer Tools',
    headline: 'Drop-in React component with clean props.',
    copy: 'Pass custom brand text, navigation items, active route state, and callbacks without coupling the navbar to a specific router.',
  },
  {
    id: 'solutions-analytics',
    label: 'Team Analytics',
    headline: 'Clear navigation paths improve discoverability.',
    copy: 'Grouped submenus keep top-level links uncluttered while guiding users directly to the product section they care about.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Great for personal portfolios and small landing pages.',
    perks: ['Single sticky navbar', 'Responsive mobile menu', 'Tailwind CSS styling'],
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    description: 'Built for growing SaaS apps with nested navigation.',
    perks: ['Desktop dropdown menus', 'Mobile accordion groups', 'Active scrollspy indicator', 'Keyboard & ARIA support'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: '$49',
    description: 'Custom design systems shared across multiple teams.',
    perks: ['White-label theming', 'Multi-brand config', 'Priority engineering support'],
    featured: false,
  },
];

const SECTION_IDS = [
  'home',
  'features',
  'solutions',
  'solutions-design',
  'solutions-dev',
  'solutions-analytics',
  'pricing',
  'about',
];

export default function App() {
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          const id = visible[0].target.id;
          setActiveHref(id.startsWith('solutions') ? '#solutions' : `#${id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar brand="Vyrex" activeHref={activeHref} onNavigate={setActiveHref} />

      <main>
        <section
          id="home"
          className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-white to-slate-50"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-100/70 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                React + Tailwind CSS
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                A responsive navbar that feels effortless on every screen.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                Resize your browser window or open this page on mobile to test the
                animated hamburger menu, dropdown accordion, scrollspy highlights,
                and frosted sticky header.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#features"
                  onClick={() => setActiveHref('#features')}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-600 hover:shadow-md hover:shadow-indigo-500/20 sm:w-auto"
                >
                  Explore features
                </a>
                <a
                  href="#solutions"
                  onClick={() => setActiveHref('#solutions')}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900 sm:w-auto"
                >
                  View solutions
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-indigo-600">Features</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Engineered for desktop precision and mobile comfort
            </h2>
            <p className="mt-3 text-slate-600">
              Clean transitions, predictable keyboard behavior, and zero external icon dependencies.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-shadow hover:shadow-md hover:shadow-slate-900/5"
              >
                <span className="inline-flex w-fit rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {feature.tag}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="solutions"
          className="border-y border-slate-200/70 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-indigo-600">Solutions</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Linked directly from the Solutions dropdown
              </h2>
              <p className="mt-3 text-slate-600">
                Open the Solutions menu in the navbar to jump straight to any section below.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SOLUTIONS.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    {item.label}
                  </p>
                  <h3 className="mt-2.5 text-lg font-semibold text-slate-900">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-sm font-semibold text-indigo-600">Pricing</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Simple demo tiers for scroll testing
            </h2>
            <p className="mt-3 text-slate-600">
              Notice how the sticky navbar keeps crisp readability while gliding over every section.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl p-7 ${
                  plan.featured
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/15 ring-1 ring-slate-900'
                    : 'border border-slate-200/80 bg-white text-slate-900 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-200">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                  <span className={plan.featured ? 'text-sm text-slate-400' : 'text-sm text-slate-500'}>
                    /month
                  </span>
                </p>
                <p className={`mt-3 text-sm ${plan.featured ? 'text-slate-300' : 'text-slate-600'}`}>
                  {plan.description}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5">
                      <svg
                        className={`h-4 w-4 shrink-0 ${
                          plan.featured ? 'text-indigo-400' : 'text-indigo-600'
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0l-3.25-3.27a1 1 0 1 1 1.42-1.408L8.75 11.88l6.54-6.584a1 1 0 0 1 1.414-.006Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className={plan.featured ? 'text-slate-200' : 'text-slate-700'}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#about"
                  onClick={() => setActiveHref('#about')}
                  className={`mt-8 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-indigo-500 text-white hover:bg-indigo-400'
                      : 'bg-slate-900 text-white hover:bg-indigo-600'
                  }`}
                >
                  Choose {plan.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-slate-200/70 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-indigo-600">About</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                Built as a standalone, reusable component
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Customize the <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">brand</code>,{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">items</code>, and{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">activeHref</code> props in{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">src/components/Navbar.jsx</code>{' '}
                to integrate this header into any React + Tailwind CSS project.
              </p>
            </div>
            <a
              href="#home"
              onClick={() => setActiveHref('#home')}
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              Back to top
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>Vyrex Responsive Navbar Demo</p>
          <p>React 19 · Vite · Tailwind CSS v4</p>
        </div>
      </footer>
    </div>
  );
}
