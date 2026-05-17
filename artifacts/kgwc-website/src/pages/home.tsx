import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2, ChevronRight, Menu, X, ArrowRight, ShieldCheck, Sparkles, Droplet } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

import logoPng from "@assets/logo3_1779031609223.png";
import logoTransparent from "@assets/logo2_1779031609223.png";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
  whatsapp: "https://wa.me/447883318175",
  email: "hello@kgwc.online",
  address: "Ryde Park Road, Rednal, Birmingham, B45 8RF",
  website: "kgwc.online"
};

const SERVICES = [
  {
    title: "Traditional Window Cleaning",
    desc: "A flawless, streak-free finish using traditional applicator and squeegee methods. We include frames, sills, and doors in every clean.",
    icon: Sparkles
  },
  {
    title: "Conservatory Cleaning",
    desc: "Complete restoration of your conservatory, including delicate glass, intricate frames, and hard-to-reach roofs.",
    icon: Home
  },
  {
    title: "Fascia & Soffit Cleaning",
    desc: "Brighten your home's exterior by removing built-up dirt, grime, and green algae from your roofline plastics.",
    icon: ShieldCheck
  },
  {
    title: "Gutter Clearing",
    desc: "Prevent damp and structural damage by keeping your gutters flowing freely, removing leaves and debris by hand.",
    icon: Droplet
  },
  {
    title: "Solar Panel Cleaning",
    desc: "Maximize your energy efficiency. We gently clean solar panels without harsh chemicals to ensure optimal performance.",
    icon: Sun
  },
  {
    title: "Soft Roof Wash",
    desc: "Safe and effective moss and algae removal for your roof, extending its lifespan and dramatically improving curb appeal.",
    icon: CheckCircle2
  }
];

// Need to define icons that were missing
function Home(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> }
function Sun(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg> }

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-secondary selection:text-primary">
      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <img 
              src={isScrolled ? logoPng : logoTransparent} 
              alt="KG Window Cleaning Logo" 
              className="h-12 md:h-16 w-auto object-contain transition-all duration-300"
            />
            <div className={`hidden sm:block font-serif font-bold text-xl md:text-2xl leading-tight ${isScrolled ? "text-primary" : "text-white"}`}>
              KG Window <br/><span className="text-secondary">Cleaning</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium">
            <button onClick={() => scrollToSection("about")} className={`transition-colors hover:text-secondary ${isScrolled ? "text-primary" : "text-white"}`}>About</button>
            <button onClick={() => scrollToSection("services")} className={`transition-colors hover:text-secondary ${isScrolled ? "text-primary" : "text-white"}`}>Services</button>
            <button onClick={() => scrollToSection("pricing")} className={`transition-colors hover:text-secondary ${isScrolled ? "text-primary" : "text-white"}`}>Pricing</button>
            <a href={CONTACT_INFO.phoneLink} className={`flex items-center gap-2 font-bold px-5 py-2.5 rounded-full transition-all ${isScrolled ? "bg-primary text-white hover:bg-primary/90" : "bg-white text-primary hover:bg-gray-100"}`}>
              <Phone className="w-4 h-4" />
              {CONTACT_INFO.phone}
            </a>
          </nav>

          <button className={`md:hidden p-2 ${isScrolled ? "text-primary" : "text-white"}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 flex flex-col gap-4 text-primary md:hidden"
          >
            <button onClick={() => scrollToSection("about")} className="text-lg font-medium text-left border-b border-gray-100 pb-2">About</button>
            <button onClick={() => scrollToSection("services")} className="text-lg font-medium text-left border-b border-gray-100 pb-2">Services</button>
            <button onClick={() => scrollToSection("pricing")} className="text-lg font-medium text-left border-b border-gray-100 pb-2">Pricing</button>
            <button onClick={() => scrollToSection("contact")} className="text-lg font-medium text-left border-b border-gray-100 pb-2">Contact</button>
            <a href={CONTACT_INFO.phoneLink} className="flex justify-center items-center gap-2 font-bold bg-primary text-white py-3 rounded-md mt-4">
              <Phone className="w-5 h-5" />
              Call {CONTACT_INFO.phone}
            </a>
          </motion.div>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558444479-c84851218670?q=80&w=2070&auto=format&fit=crop" 
            alt="Window cleaning" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-secondary font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Serving Birmingham & Surrounding Areas</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
                Master Craftsmanship.<br />
                <span className="text-secondary italic">Crystal Clear Views.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
                We believe in doing things the right way. No water-fed poles. Just pure hand-finish methods for a genuinely spotless, detailed result you can see and feel.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-secondary text-primary hover:bg-secondary/90 text-lg h-14 px-8 font-bold"
                  onClick={() => scrollToSection("contact")}
                >
                  Get a Free Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <a href={CONTACT_INFO.phoneLink}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full sm:w-auto text-lg h-14 px-8 border-white text-primary bg-white hover:bg-white/90 font-bold"
                  >
                    <Phone className="mr-2 w-5 h-5" />
                    Call {CONTACT_INFO.phone}
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATOR / ABOUT */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">The KG Difference</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
                No water-fed poles.<br/>
                <span className="text-secondary">Pure hand-finish every time.</span>
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Many modern window cleaners use long poles from the ground, leaving frames wet and hoping for the best. We don't. We climb ladders, inspect the glass closely, and clean your windows, frames, sills, and doors by hand.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                It takes longer, and it requires more skill, but the result is a premium, streak-free finish that automated systems simply cannot match. We treat your home with the respect it deserves.
              </p>
              <div className="pt-4 flex flex-col gap-4">
                {[
                  "Frames, sills, and doors included as standard",
                  "Close-up inspection and detailing",
                  "Traditional applicator and squeegee method",
                  "Fully insured and highly experienced"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-secondary/20 p-1.5 rounded-full">
                      <CheckCircle2 className="text-secondary w-5 h-5" />
                    </div>
                    <span className="font-medium text-primary">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1621293954908-907159247fc8?q=80&w=2070&auto=format&fit=crop" 
                  alt="Professional traditional window cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-primary text-white p-8 rounded-xl shadow-xl max-w-xs z-20">
                <div className="font-serif text-5xl text-secondary mb-2">100%</div>
                <div className="font-medium text-lg">Satisfaction guaranteed on every clean we perform.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Complete Exterior Care</h3>
            <p className="text-gray-600 text-lg">From delicate conservatory roofs to heavy moss removal, we provide comprehensive cleaning services to protect and beautify your property.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 bg-primary text-white relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4">Transparent Pricing</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6">Honest Rates for Premium Work</h3>
            <p className="text-gray-300 text-lg">We believe in transparent, straightforward pricing. As every home is different, prices are given as a range. The final quote depends on access and condition.</p>
          </div>

          <div className="overflow-x-auto pb-8">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr>
                  <th className="p-4 border-b border-white/20 font-serif text-xl font-bold text-secondary">Service</th>
                  <th className="p-4 border-b border-white/20 font-serif text-lg font-bold">Small<br/><span className="text-sm font-sans font-normal text-gray-400">1-2 bed / terrace</span></th>
                  <th className="p-4 border-b border-white/20 font-serif text-lg font-bold">Medium<br/><span className="text-sm font-sans font-normal text-gray-400">3 bed semi</span></th>
                  <th className="p-4 border-b border-white/20 font-serif text-lg font-bold">Large<br/><span className="text-sm font-sans font-normal text-gray-400">4 bed detached</span></th>
                  <th className="p-4 border-b border-white/20 font-serif text-lg font-bold">Extra Large<br/><span className="text-sm font-sans font-normal text-gray-400">5+ bed / big access</span></th>
                </tr>
              </thead>
              <tbody className="divide-y border-white/10">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Full house clean<br/><span className="text-sm text-gray-400 font-normal">Outside windows + frames/sills + doors</span></td>
                  <td className="p-4">£45–£60</td>
                  <td className="p-4">£60–£80</td>
                  <td className="p-4">£80–£110</td>
                  <td className="p-4">£110–£150</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Gutter clear</td>
                  <td className="p-4">£60–£80</td>
                  <td className="p-4">£80–£110</td>
                  <td className="p-4">£110–£150</td>
                  <td className="p-4">£150–£220</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Fascia + soffit clean</td>
                  <td className="p-4">£70–£95</td>
                  <td className="p-4">£95–£130</td>
                  <td className="p-4">£130–£170</td>
                  <td className="p-4">£170–£240</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Conservatory clean<br/><span className="text-sm text-gray-400 font-normal">Glass + frames</span></td>
                  <td className="p-4">£35–£55</td>
                  <td className="p-4">£55–£80</td>
                  <td className="p-4">£80–£120</td>
                  <td className="p-4">£120–£170</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Conservatory roof clean</td>
                  <td className="p-4">£60–£90</td>
                  <td className="p-4">£90–£130</td>
                  <td className="p-4">£130–£180</td>
                  <td className="p-4">£180–£260</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-4 py-6 font-medium">Solar panel clean<br/><span className="text-sm text-gray-400 font-normal">Up to 10 panels</span></td>
                  <td className="p-4">£40–£60</td>
                  <td className="p-4">£60–£85</td>
                  <td className="p-4">£85–£120</td>
                  <td className="p-4">£120–£170</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
            <h5 className="font-bold text-secondary mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> 
              Important Notes on Pricing
            </h5>
            <p className="text-gray-300">
              <strong>Extras:</strong> Heavy moss/algae, awkward access, or very dirty first cleans may incur an additional +£20–£40. Extra solar panels (over 10) are charged at +£4–£7 per panel. 
              <br/><br/>
              <em>We do not rush our work. Every price reflects the time needed to safely position ladders and perform a meticulous hand-finish on your property.</em>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto bg-gray-50 rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row">
            
            <div className="p-10 md:p-14 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Get in Touch</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">Request Your Free Quote Today</h3>
              <p className="text-gray-600 mb-8">
                Ready for a truly clear view? Contact us today to discuss your property. We're happy to provide a personalized quote based on your specific needs.
              </p>
              
              <div className="space-y-6">
                <a href={CONTACT_INFO.phoneLink} className="flex items-center gap-4 group">
                  <div className="bg-primary text-white p-3 rounded-full group-hover:bg-secondary transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Call or Text</div>
                    <div className="text-xl font-bold text-primary">{CONTACT_INFO.phone}</div>
                  </div>
                </a>
                
                <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="bg-[#25D366] text-white p-3 rounded-full group-hover:bg-[#128C7E] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">WhatsApp</div>
                    <div className="text-xl font-bold text-primary">Message Us</div>
                  </div>
                </a>

                <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-4 group">
                  <div className="bg-primary/10 text-primary p-3 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Email</div>
                    <div className="text-xl font-bold text-primary">{CONTACT_INFO.email}</div>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="bg-gray-200 text-gray-500 p-3 rounded-full">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Base</div>
                    <div className="text-lg font-bold text-primary">{CONTACT_INFO.address}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 relative min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1527689638836-411945a2b57c?q=80&w=2000&auto=format&fit=crop" 
                alt="Beautiful clean windows" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-gray-300 py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={logoTransparent} alt="KG Window Cleaning" className="h-16 w-auto opacity-90" />
            <p className="text-sm">Premium traditional window cleaning in Birmingham.</p>
          </div>
          
          <div className="flex gap-6">
            <button onClick={() => scrollToSection("about")} className="hover:text-secondary transition-colors">About</button>
            <button onClick={() => scrollToSection("services")} className="hover:text-secondary transition-colors">Services</button>
            <button onClick={() => scrollToSection("pricing")} className="hover:text-secondary transition-colors">Pricing</button>
          </div>

          <div className="text-sm">
            &copy; {new Date().getFullYear()} KG Window Cleaning. All rights reserved.
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href={CONTACT_INFO.whatsapp} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
        aria-label="Contact us on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
        <span className="absolute right-full mr-4 bg-white text-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Message us for a quote
        </span>
      </a>

    </div>
  );
}
