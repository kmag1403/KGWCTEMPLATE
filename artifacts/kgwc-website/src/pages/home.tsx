import { motion } from "framer-motion";
import { Link } from "wouter";
import { Phone, ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Droplet, Home as HomeIcon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
};

const HIGHLIGHTS = [
  { icon: Sparkles, title: "Traditional Windows", desc: "Streak-free glass with frames, sills & doors included." },
  { icon: HomeIcon, title: "Conservatories", desc: "Full cleans including roofs, frames and fins." },
  { icon: ShieldCheck, title: "Fascia & Soffits", desc: "Roofline plastics restored to bright white." },
  { icon: Droplet, title: "Gutter Clearing", desc: "Debris removed by hand to protect your home." },
  { icon: Sun, title: "Solar Panels", desc: "Non-abrasive cleaning for peak energy output." },
  { icon: CheckCircle2, title: "Soft Roof Wash", desc: "Moss and algae removed without pressure damage." },
];

export default function HomePage() {
  return (
    <Layout heroTransparent>

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center pt-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1558444479-c84851218670?q=80&w=2070&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{ background: "rgba(26,54,93,0.80)" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-secondary font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Serving Birmingham &amp; Surrounding Areas</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Master Craftsmanship.<br />
              <span className="text-secondary italic">Crystal Clear Views.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              No water-fed poles. Just pure hand-finish methods — we climb the ladder, inspect the glass up close, and hand-clean every window, frame, sill and door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-secondary text-primary hover:bg-secondary/90 text-lg h-14 px-8 font-bold">
                  Get a Free Quote <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href={CONTACT_INFO.phoneLink}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-white text-primary bg-white hover:bg-white/90 font-bold">
                  <Phone className="mr-2 w-5 h-5" />
                  Call {CONTACT_INFO.phone}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE KG DIFFERENCE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-primary font-bold tracking-widest uppercase text-sm">The KG Difference</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
                No water-fed poles.<br />
                <span className="text-secondary">Pure hand-finish every time.</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Many modern window cleaners use long poles from the ground, leaving frames wet and hoping for the best. We don't. We climb ladders, inspect the glass closely, and clean every surface by hand.
              </p>
              <div className="flex flex-col gap-4 pt-2">
                {[
                  "Frames, sills, and doors included as standard",
                  "Close-up inspection and detailing on every visit",
                  "Traditional applicator and squeegee method",
                  "Fully insured and highly experienced",
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-secondary/20 p-1.5 rounded-full shrink-0">
                      <CheckCircle2 className="text-secondary w-5 h-5" />
                    </div>
                    <span className="font-medium text-primary">{point}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 pt-2">
                <Link href="/services">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Our Services <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="ghost" className="text-primary hover:text-secondary">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative mt-12 lg:mt-0"
            >
              <div
                className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1621293954908-907159247fc8?q=80&w=2070&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-xl max-w-[220px] z-20">
                <div className="font-serif text-5xl text-secondary mb-1">100%</div>
                <div className="font-medium">Satisfaction guaranteed on every clean.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Complete Exterior Care</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
            {HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-100 text-center group hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-primary text-sm md:text-base mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-snug">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services">
              <Button className="bg-primary text-white hover:bg-primary/90 px-8">
                See All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-primary py-14">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-1">Ready for a truly clear view?</h2>
            <p className="text-gray-300">Contact us today for a free, no-obligation quote.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8">
                Get a Quote
              </Button>
            </Link>
            <a href={CONTACT_INFO.phoneLink}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-bold px-8">
                <Phone className="mr-2 w-4 h-4" /> Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>

    </Layout>
  );
}
