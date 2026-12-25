import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { PRODUCTS } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setProductsDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#dcdedd]/80 bg-white/95 shadow-[0_6px_24px_rgba(1,16,28,0.06)] backdrop-blur-md'
          : 'border-b border-[#dcdedd]/50 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-modiplast flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 focus:outline-none" aria-label="ModiPlast Home">
          <img
            src="/assets/logo/modiplast-logo.png"
            alt="ModiPlast Exim Pvt. Ltd."
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              const isProductsActive = location.pathname.startsWith('/products');
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setProductsDropdownOpen(true)}
                  onMouseLeave={() => setProductsDropdownOpen(false)}
                >
                  <NavLink
                    to={item.path}
                    className={`group relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-[0.06em] transition-colors ${
                      isProductsActive ? 'text-[#2762f5]' : 'text-[#01101c] hover:text-[#2762f5]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        productsDropdownOpen ? 'rotate-180 text-[#2762f5]' : ''
                      }`}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#2762f5] transition-all duration-300 ${
                        isProductsActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </NavLink>

                  <AnimatePresence>
                    {productsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full w-72 pt-2"
                      >
                        <div className="overflow-hidden rounded-xl border border-[#dcdedd] bg-white p-2 shadow-[0_18px_40px_rgba(1,16,28,0.12)]">
                          {PRODUCTS.map((product) => (
                            <Link
                              key={product.id}
                              to={`/products#${product.slug}`}
                              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#01101c] transition-colors hover:bg-[#f5f5f5] hover:text-[#2762f5]"
                            >
                              <img
                                src={product.cardImage}
                                alt={product.shortName}
                                className="h-9 w-11 rounded object-cover"
                              />
                              <span className="line-clamp-1">{product.shortName}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] font-semibold tracking-[0.06em] transition-colors ${
                    isActive ? 'text-[#2762f5]' : 'text-[#01101c] hover:text-[#2762f5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#2762f5] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-[#dcdedd] px-3.5 py-2 text-xs font-semibold text-[#01101c] transition-colors hover:border-[#2762f5] hover:text-[#2762f5]"
          >
            <Phone className="h-3.5 w-3.5 text-[#2762f5]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/contact#inquiry"
            className="rounded-lg bg-[#2762f5] px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#1470a8]"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#dcdedd] text-[#01101c] transition-colors hover:border-[#2762f5] lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Slide-In Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#dcdedd] bg-white lg:hidden"
          >
            <nav className="container-modiplast flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.path} className="flex flex-col">
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.path}
                          className={({ isActive }) =>
                            `flex-1 py-3 text-sm font-semibold tracking-wide ${
                              isActive ? 'text-[#2762f5]' : 'text-[#01101c]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((v) => !v)}
                          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#01101c] hover:bg-[#f5f5f5]"
                          aria-label="Toggle product categories"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileProductsOpen ? 'rotate-180 text-[#2762f5]' : ''
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            <div className="flex flex-col gap-1 border-l-2 border-[#dcdedd] py-1 pl-3">
                              {PRODUCTS.map((product) => (
                                <Link
                                  key={product.id}
                                  to={`/products#${product.slug}`}
                                  className="py-2 text-sm text-[#4a4a4a] hover:text-[#2762f5]"
                                >
                                  {product.shortName}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `py-3 text-sm font-semibold tracking-wide ${
                        isActive ? 'text-[#2762f5]' : 'text-[#01101c]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-[#dcdedd] pt-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#dcdedd] px-4 py-3 text-sm font-semibold text-[#01101c]"
                >
                  <Phone className="h-4 w-4 text-[#2762f5]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact#inquiry"
                  className="inline-flex items-center justify-center rounded-lg bg-[#2762f5] px-4 py-3 text-sm font-semibold text-white"
                >
                  Request Business Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
