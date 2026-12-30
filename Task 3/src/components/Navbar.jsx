import { useEffect, useRef, useState } from 'react';

const DEFAULT_NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  {
    label: 'Solutions',
    href: '#solutions',
    children: [
      {
        label: 'Design Systems',
        description: 'Reusable tokens and accessible UI primitives',
        href: '#solutions-design',
        icon: (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        ),
      },
      {
        label: 'Developer Tools',
        description: 'Zero-config workflows built for modern React teams',
        href: '#solutions-dev',
        icon: (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 6l-2 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        label: 'Team Analytics',
        description: 'Track adoption, performance, and release velocity',
        href: '#solutions-analytics',
        icon: (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 19h16M7 16v-5M12 16V8M17 16v-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export default function Navbar({
  brand = 'Vyrex',
  items = DEFAULT_NAV_ITEMS,
  activeHref = '#home',
  onNavigate,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setOpenMobileGroup(null);
      } else {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (openDropdown) {
          setOpenDropdown(null);
        } else if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen, openDropdown]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
  };

  const handleLinkClick = (href) => {
    closeAllMenus();
    if (onNavigate) {
      onNavigate(href);
    }
  };

  const isItemActive = (item) => {
    if (activeHref === item.href) return true;
    if (item.children) {
      return item.children.some((child) => child.href === activeHref);
    }
    return false;
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? 'border-b border-slate-200/80 bg-white/85 shadow-sm shadow-slate-900/5 backdrop-blur-md'
            : 'border-b border-transparent bg-white/60 backdrop-blur-sm'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-indigo-600">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6l8 12 8-12" />
                <path d="M9.5 6L12 10l2.5-4" className="opacity-70" />
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              {brand}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const active = isItemActive(item);
              const hasChildren = Boolean(item.children?.length);
              const isDropdownOpen = openDropdown === item.label;

              if (hasChildren) {
                return (
                  <li key={item.label} className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                        active || isDropdownOpen
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-indigo-600' : ''
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    <div
                      role="menu"
                      aria-label={`${item.label} submenu`}
                      inert={!isDropdownOpen}
                      className={`absolute left-1/2 top-full mt-2 w-80 -translate-x-1/2 origin-top rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/10 transition-all duration-200 motion-reduce:transition-none ${
                        isDropdownOpen
                          ? 'visible scale-100 opacity-100 translate-y-0'
                          : 'invisible pointer-events-none scale-95 opacity-0 -translate-y-1'
                      }`}
                    >
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          role="menuitem"
                          href={child.href}
                          onClick={() => handleLinkClick(child.href)}
                          className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 shadow-xs transition-colors group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                            {child.icon}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700">
                              {child.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                              {child.description}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                      active
                        ? 'text-indigo-600'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-indigo-600"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href="#about"
              onClick={() => handleLinkClick('#about')}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Log in
            </a>
            <a
              href="#pricing"
              onClick={() => handleLinkClick('#pricing')}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-indigo-600 hover:shadow-md hover:shadow-indigo-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Get started
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:hidden"
          >
            <span className="sr-only">
              {isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            </span>
            <div className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'top-[7px] rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen ? 'top-[7px] -rotate-45' : 'top-[14px]'
                }`}
              />
            </div>
          </button>
        </nav>

        <div
          id="mobile-navigation-menu"
          inert={!isMobileMenuOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${
            isMobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200/70 bg-white px-4 pb-6 pt-3 sm:px-6">
              <ul className="space-y-1">
                {items.map((item) => {
                  const active = isItemActive(item);
                  const hasChildren = Boolean(item.children?.length);
                  const isGroupOpen = openMobileGroup === item.label;

                  if (hasChildren) {
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileGroup((prev) =>
                              prev === item.label ? null : item.label
                            )
                          }
                          aria-expanded={isGroupOpen}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                            active || isGroupOpen
                              ? 'bg-slate-100 text-slate-900'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          <span>{item.label}</span>
                          <svg
                            className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${
                              isGroupOpen ? 'rotate-180 text-indigo-600' : ''
                            }`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>

                        <div
                          inert={!isGroupOpen}
                          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                            isGroupOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="ml-4 mt-1 space-y-1 border-l border-slate-200 pl-3">
                              {item.children.map((child) => (
                                <li key={child.label}>
                                  <a
                                    href={child.href}
                                    onClick={() => handleLinkClick(child.href)}
                                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                  >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                      {child.icon}
                                    </span>
                                    <div>
                                      <p className="font-medium text-slate-800">{child.label}</p>
                                      <p className="text-xs text-slate-500">{child.description}</p>
                                    </div>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => handleLinkClick(item.href)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          active
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-indigo-600"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 sm:grid-cols-2">
                <a
                  href="#about"
                  onClick={() => handleLinkClick('#about')}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Log in
                </a>
                <a
                  href="#pricing"
                  onClick={() => handleLinkClick('#pricing')}
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Get started
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        aria-hidden="true"
        onClick={closeAllMenus}
        className={`fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
    </>
  );
}
