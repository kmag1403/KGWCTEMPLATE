import { motion } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, ArrowRight, Phone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
};

const SIZES = [
  { label: "Small", sub: "1–2 bed / terrace" },
  { label: "Medium", sub: "3 bed semi" },
  { label: "Large", sub: "4 bed detached" },
  { label: "XL", sub: "5+ bed / big access" },
];

const PRICE_ROWS = [
  {
    name: "Full house clean",
    sub: "Outside windows + frames, sills & doors",
    prices: ["£45–£60", "£60–£80", "£80–£110", "£110–£150"],
  },
  {
    name: "Gutter clear",
    sub: null,
    prices: ["£60–£80", "£80–£110", "£110–£150", "£150–£220"],
  },
  {
    name: "Fascia & soffit clean",
    sub: null,
    prices: ["£70–£95", "£95–£130", "£130–£170", "£170–£240"],
  },
  {
    name: "Conservatory clean",
    sub: "Glass + frames",
    prices: ["£35–£55", "£55–£80", "£80–£120", "£120–£170"],
  },
  {
    name: "Conservatory roof clean",
    sub: null,
    prices: ["£60–£90", "£90–£130", "£130–£180", "£180–£260"],
  },
  {
    name: "Solar panel clean",
    sub: "Up to 10 panels",
    prices: ["£40–£60", "£60–£85", "£85–£120", "£120–£170"],
  },
];

export default function PricingPage() {
  return (
    <Layout>
      {/* PAGE HEADER */}
      <div className="bg-primary pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Transparent Pricing</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Honest Rates for Premium Work</h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              We believe in transparent, straightforward pricing. Every home is different, so prices are given as a range. Your final quote depends on access and condition.
            </p>
          </motion.div>
        </div>
      </div>

      {/* PRICING CARDS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">

          {/* Property size legend */}
          <div className="grid grid-cols-4 gap-2 mb-4 px-1">
            {SIZES.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-bold text-primary text-sm md:text-base">{s.label}</div>
                <div className="text-gray-400 text-xs leading-tight hidden sm:block">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Service rows */}
          <div className="flex flex-col gap-3">
            {PRICE_ROWS.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 md:p-5"
              >
                <div className="mb-3">
                  <span className="font-bold text-primary text-base md:text-lg">{row.name}</span>
                  {row.sub && (
                    <span className="text-gray-400 text-sm ml-2">— {row.sub}</span>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {row.prices.map((price, j) => (
                    <div key={j} className="bg-primary/5 rounded-xl py-2.5 px-1 text-center">
                      <span className="font-bold text-primary text-xs sm:text-sm md:text-base">{price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Notes */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 bg-white border border-secondary/30 border-l-4 border-l-secondary rounded-2xl p-6 shadow-sm"
          >
            <h3 className="font-bold text-primary mb-3 flex items-center gap-2">
              <Info className="w-5 h-5 text-secondary" />
              A few things worth knowing
            </h3>
            <ul className="flex flex-col gap-2 text-gray-600 text-sm leading-relaxed">
              <li><strong className="text-primary">Extras:</strong> Heavy moss/algae, awkward access, or very dirty first cleans may add <strong>+£20–£40</strong>.</li>
              <li><strong className="text-primary">Extra solar panels</strong> (over 10): <strong>+£4–£7 per panel</strong>.</li>
              <li><strong className="text-primary">All prices include</strong> safe ladder positioning, a hand-finish, and our satisfaction guarantee.</li>
              <li className="italic text-gray-400">Final quote confirmed before any work begins — no surprises.</li>
            </ul>
          </motion.div>

          {/* Not sure box */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm mb-4">Not sure which size applies to your property?</p>
            <Link href="/contact">
              <Button className="bg-primary text-white hover:bg-primary/90 px-8">
                <Sparkles className="mr-2 w-4 h-4" /> Get a Personalised Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-14">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-1">Seen a service you need?</h2>
            <p className="text-gray-300">Call or message us for a free quote — we usually respond same day.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8">
                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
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
