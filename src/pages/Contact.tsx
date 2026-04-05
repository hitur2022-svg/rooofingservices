import { motion } from "motion/react";
import { MapPin, Mail, Phone, Clock, ShieldCheck } from "lucide-react";

const Contact = () => {
  const contactItems = [
    { 
      label: "Physical Address", 
      val: "123 Broad Street, Reading, RG1 2BD", 
      icon: <MapPin className="w-5 h-5" />,
      color: "text-brand-accent-orange",
      bg: "bg-brand-accent-orange/10"
    },
    { 
      label: "Digital Mail", 
      val: "info@readingroofing.co.uk", 
      icon: <Mail className="w-5 h-5" />,
      color: "text-brand-accent-blue",
      bg: "bg-brand-accent-blue/10"
    },
    { 
      label: "Voice Line", 
      val: "0118 000 0000", 
      icon: <Phone className="w-5 h-5" />,
      color: "text-brand-accent-teal",
      bg: "bg-brand-accent-teal/10"
    }
  ];

  return (
    <section className="py-40 bg-brand-bone min-h-screen relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-brand-accent-orange/5 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-brand-accent-teal/5 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="technical-label mb-4 block">Get In Touch</span>
              <h2 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-[1.1] mb-12">
                Reading <br />
                <span className="text-brand-accent-orange">Headquarters.</span>
              </h2>
              
              <div className="space-y-8 mb-16">
                {contactItems.map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex gap-6 group p-4 -ml-4 rounded-2xl hover:bg-white/50 transition-all duration-300"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-xl font-bold tracking-tight text-brand-primary group-hover:text-brand-accent-orange transition-colors">{item.val}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-8 bg-brand-primary text-white rounded-[2rem] shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <ShieldCheck size={80} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-2 rounded-full bg-brand-accent-orange animate-pulse"></div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-accent-orange">Emergency Support</h4>
                  </div>
                  <p className="text-white/70 leading-relaxed mb-8 font-medium">
                    For urgent storm damage or critical leaks, our rapid response team is available 24/7 across Berkshire.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Clock size={18} className="text-brand-accent-orange" />
                    </div>
                    <a href="tel:01180000000" className="text-3xl font-display font-bold tracking-tight hover:text-brand-accent-orange transition-colors">
                      0118 000 0000
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="bg-white p-4 rounded-[3rem] shadow-strong relative overflow-hidden border border-slate-100 group"
            >
              <div className="h-[700px] rounded-[2.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.256214563851!2d-0.975416023384232!3d51.45347697179975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48769b1602766099%3A0x446487968565500!2sReading%20Town%20Centre!5e0!3m2!1sen!2suk!4v1712310000000!5m2!1sen!2suk"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Reading Headquarters Location"
                ></iframe>
              </div>
              
              {/* Map Overlay Badge */}
              <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Office Open</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
