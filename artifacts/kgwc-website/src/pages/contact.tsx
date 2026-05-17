import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import Layout from "@/components/Layout";

const CONTACT_INFO = {
  phone: "07883 318175",
  phoneLink: "tel:07883318175",
  whatsapp: "https://wa.me/447883318175",
  email: "hello@kgwc.online",
  address: "Ryde Park Road, Rednal, Birmingham, B45 8RF",
};

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const CONTACT_METHODS = [
  {
    label: "Call or Text",
    value: CONTACT_INFO.phone,
    href: CONTACT_INFO.phoneLink,
    icon: Phone,
    iconBg: "bg-primary",
    iconColor: "text-white",
    desc: "We're available Monday to Saturday, 7am–6pm.",
  },
  {
    label: "WhatsApp",
    value: "Message us on WhatsApp",
    href: CONTACT_INFO.whatsapp,
    iconBg: "bg-[#25D366]",
    iconColor: "text-white",
    customIcon: <WhatsAppIcon size={22} />,
    desc: "Send us a photo of your property for an instant quote.",
    external: true,
  },
  {
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    icon: Mail,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    desc: "We aim to reply within a few hours on working days.",
  },
];

export default function ContactPage() {
  return (
    <Layout>
      {/* PAGE HEADER */}
      <div className="bg-primary pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">Get in Touch</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Request a Free Quote</h1>
            <p className="text-gray-300 text-lg max-w-2xl">
              We're happy to discuss your property with no obligation. Call, text, WhatsApp or email — whichever works best for you.
            </p>
          </motion.div>
        </div>
      </div>

      {/* CONTACT CARDS */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="flex flex-col gap-4">
            {CONTACT_METHODS.map((method, i) => (
              <motion.a
                key={i}
                href={method.href}
                target={method.external ? "_blank" : undefined}
                rel={method.external ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-testid={`link-contact-${method.label.toLowerCase().replace(/\s/g, "-")}`}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6 flex items-start gap-5 hover:shadow-md hover:border-secondary/40 transition-all group"
              >
                <div className={`${method.iconBg} ${method.iconColor} p-3 rounded-xl shrink-0 group-hover:scale-105 transition-transform`}>
                  {method.customIcon ?? (method.icon && <method.icon className="w-6 h-6" />)}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">{method.label}</p>
                  <p className="font-bold text-primary text-lg md:text-xl mb-1">{method.value}</p>
                  <p className="text-gray-500 text-sm">{method.desc}</p>
                </div>
              </motion.a>
            ))}

            {/* Address — non-clickable */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6 flex items-start gap-5"
            >
              <div className="bg-gray-100 text-gray-500 p-3 rounded-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Our Base</p>
                <p className="font-bold text-primary text-lg md:text-xl mb-1">{CONTACT_INFO.address}</p>
                <p className="text-gray-500 text-sm">We serve Birmingham, Rednal, and all surrounding areas.</p>
              </div>
            </motion.div>
          </div>

          {/* Tip box */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 bg-secondary/10 border border-secondary/25 rounded-2xl p-5 text-center"
          >
            <p className="text-primary font-medium text-sm">
              <strong>Tip:</strong> Send us a photo of your property on WhatsApp and we can often give you an instant quote without needing to visit.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
