import { motion } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, Home as HomeIcon, ShieldCheck, Droplet, Sun, CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
};

const SERVICES = [
  {
    icon: Sparkles,
    title: "Traditional Window Cleaning",
    sub: "Our signature service",
    desc: "We use a traditional applicator and squeegee method — the only way to truly inspect and clean glass up close. Every clean includes frames, sills, and doors as standard. No water-fed poles, no guesswork, no streaks.",
    bullets: [
      "Frames, sills and doors always included",
      "Squeeze-dry finish with no drips",
      "Detailed inspection of each pane",
      "Safe ladder positioning on any property",
    ],
  },
  {
    icon: HomeIcon,
    title: "Conservatory Cleaning",
    sub: "Inside & out",
    desc: "Conservatories need specialist care — the angles, fins, and decorative cresting can trap dirt that a pole simply can't reach. We hand-clean every panel, frame, and roof section for a complete restoration.",
    bullets: [
      "Full glass and frame clean",
      "Intricate roof sections and ridges",
      "Decorative fins and cresting",
      "Seal and gasket inspection included",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Fascia & Soffit Cleaning",
    sub: "Roofline restoration",
    desc: "Your roofline plastics accumulate green algae, black mould, and general grime over time. We clean every section by hand, restoring the bright white finish and protecting the material from long-term deterioration.",
    bullets: [
      "Full roofline including bargeboards",
      "Algae and mould removal",
      "Safe ladder access at full height",
      "Protects plastics from UV damage",
    ],
  },
  {
    icon: Droplet,
    title: "Gutter Clearing",
    sub: "Prevent costly water damage",
    desc: "Blocked gutters are one of the most common causes of damp and structural damage in UK homes. We clear all leaves, moss, and debris by hand, check for damage, and ensure every downpipe flows freely.",
    bullets: [
      "Complete debris removal by hand",
      "Downpipe flush and flow check",
      "Visual inspection for cracks and sagging",
      "Reduces risk of damp and overflow",
    ],
  },
  {
    icon: Sun,
    title: "Solar Panel Cleaning",
    sub: "Maximise your energy output",
    desc: "Dirty solar panels can lose up to 25% of their efficiency. We use non-abrasive, gentle techniques to remove bird droppings, dust, and grime without risking your panels or invalidating any warranty.",
    bullets: [
      "Non-abrasive, safe cleaning method",
      "No harsh chemicals used",
      "Up to 10 panels — larger arrays quoted",
      "Improves output and extends lifespan",
    ],
  },
  {
    icon: CheckCircle2,
    title: "Soft Roof Wash",
    sub: "Moss & algae removal",
    desc: "High-pressure washing can crack tiles and void roof warranties. Our soft wash method removes moss and algae safely using low-pressure water and specialist treatments — leaving your roof clean without the risk.",
    bullets: [
      "No high-pressure water used",
      "Safe for all tile types",
      "Moss and lichen removal",
      "Dramatically improves kerb appeal",
    ],
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* PAGE HEADER */}
      <div className="bg-primary pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">What We Offer</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Our Services</h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              Every service we offer is carried out by hand, from the ladder up. No poles, no shortcuts — just proper traditional craftsmanship.
            </p>
          </motion.div>
        </div>
      </div>

      {/* SERVICES LIST */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="shrink-0">
                    <div className="w-16 h-16 bg-primary/8 text-primary rounded-2xl flex items-center justify-center">
                      <service.icon className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-secondary font-bold text-xs uppercase tracking-wider mb-1">{service.sub}</p>
                    <h2 className="text-2xl font-serif font-bold text-primary mb-3">{service.title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-5">{service.desc}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.bullets.map((b, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-14">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-1">Need a quote for any of these?</h2>
            <p className="text-gray-300">Get in touch — we're happy to discuss your property with no obligation.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8">
                Get a Quote <ArrowRight className="ml-2 w-4 h-4" />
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
