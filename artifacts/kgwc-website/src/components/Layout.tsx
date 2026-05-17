import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import logoPng from "@assets/logo3_1779031609223.png";
import logoTransparent from "@assets/logo2_1779031609223.png";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
  whatsapp: "https://wa.me/447883318175",
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

function WhatsAppIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

interface LayoutProps {
  children: React.ReactNode;
  heroTransparent?: boolean;
}

export default function Layout({ children, heroTransparent = false }: LayoutProps) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(!heroTransparent);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!heroTransparent) {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroTransparent]);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const solidHeader = isScrolled || !heroTransparent;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">

      {/* HEADER */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          solidHeader ? "bg-white shadow-md py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src={solidHeader ? logoPng : logoTransparent}
              alt="KG Window Cleaning Logo"
              className="h-12 md:h-14 w-auto object-contain transition-all duration-300"
            />
            <div
              className={`hidden sm:block font-serif font-bold text-xl leading-tight transition-colors ${
                solidHeader ? "text-primary" : "text-white"
              }`}
            >
              KG Window <br />
              <span className="text-secondary">Cleaning</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 font-medium">
            {NAV_LINKS.map((link) => {
              const active = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors hover:text-secondary pb-0.5 border-b-2 ${
                    active
                      ? "border-secondary text-secondary"
                      : `border-transparent ${solidHeader ? "text-primary" : "text-white"}`
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={CONTACT_INFO.phoneLink}
              className={`flex items-center gap-2 font-bold px-5 py-2.5 rounded-full transition-all ${
                solidHeader
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-white text-primary hover:bg-gray-100"
              }`}
            >
              <Phone className="w-4 h-4" />
              {CONTACT_INFO.phone}
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 ${solidHeader ? "text-primary" : "text-white"}`}
            onClick={() => setMobileMenuOpen((v) => !v)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 w-full bg-white shadow-xl py-4 px-4 flex flex-col gap-1 md:hidden"
            >
              {NAV_LINKS.map((link) => {
                const active = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3 px-3 rounded-lg text-lg font-medium border-b border-gray-100 last:border-0 ${
                      active ? "text-secondary bg-secondary/5" : "text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={CONTACT_INFO.phoneLink}
                className="flex justify-center items-center gap-2 font-bold bg-primary text-white py-3 rounded-xl mt-3"
              >
                <Phone className="w-5 h-5" />
                Call {CONTACT_INFO.phone}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* PAGE CONTENT */}
      <main className="flex-1">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-primary text-gray-300 py-10 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img src={logoTransparent} alt="KG Window Cleaning" className="h-12 w-auto opacity-90" />
              <p className="text-sm max-w-xs">Premium traditional window cleaning across Birmingham & surrounding areas.</p>
            </div>

            <nav className="flex gap-5 text-sm">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-secondary transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="text-sm text-center md:text-right">
              <a href={CONTACT_INFO.phoneLink} className="font-bold text-secondary hover:text-white transition-colors block mb-1">
                {CONTACT_INFO.phone}
              </a>
              <span className="opacity-60">&copy; {new Date().getFullYear()} KG Window Cleaning</span>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={CONTACT_INFO.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
        aria-label="Contact us on WhatsApp"
        data-testid="link-whatsapp-float"
      >
        <WhatsAppIcon />
        <span className="absolute right-full mr-4 bg-white text-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Message us for a quote
        </span>
      </a>
    </div>
  );
}
