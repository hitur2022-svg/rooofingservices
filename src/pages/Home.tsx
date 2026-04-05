import { motion } from "motion/react";
import { ArrowRight, Hammer, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Immersive Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=2070&auto=format&fit=crop" 
          alt="Professional Roofing Installation" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bone via-brand-bone/95 to-brand-bone/30"></div>
      </div>

      <div className="section-container relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="flex items-center gap-3 mb-8">
                <span className="technical-label">Expert Roofing Services</span>
                <div className="h-px w-12 bg-brand-accent-orange/30"></div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.1] tracking-tight mb-8">
                Your Local <br />
                <span className="text-brand-accent-orange">Roofing Experts.</span>
              </h1>
              
              <div className="max-w-lg">
                <p className="text-lg text-brand-primary/70 mb-10 leading-relaxed font-medium">
                  Reliable protection for your home and family. We combine traditional craftsmanship with modern materials to provide Reading's most trusted roofing services.
                </p>
                
                <div className="flex flex-wrap gap-5">
                  <Link to="/services" className="btn-primary group flex items-center gap-3">
                    Our Services
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                  </Link>
                  <a href="tel:01180000000" className="btn-secondary">
                    Contact Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2070&auto=format&fit=crop"
                alt="Renovated Modern Roof"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            {/* Soft Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-2xl shadow-xl hidden md:block border border-slate-50">
              <span className="block text-4xl font-display font-bold text-brand-accent-orange leading-none mb-1">20+</span>
              <span className="text-xs font-bold text-brand-primary/40 uppercase tracking-wider">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      title: "Local Expertise",
      desc: "Deep roots in Reading and a thorough understanding of Berkshire's unique roofing needs.",
      id: "01",
      color: "text-brand-accent-orange"
    },
    {
      title: "Quality Materials",
      desc: "We only use premium, weather-tested materials to ensure your roof stands the test of time.",
      id: "02",
      color: "text-brand-accent-blue"
    },
    {
      title: "Reliable Service",
      desc: "Our team is committed to transparency, punctuality, and exceptional results on every job.",
      id: "03",
      color: "text-brand-accent-teal"
    }
  ];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop"
                alt="Quality Craftsmanship"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-brand-accent-orange/20 rounded-tl-3xl pointer-events-none"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-4 border-b-4 border-brand-accent-teal/20 rounded-br-3xl pointer-events-none"></div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="technical-label mb-6 block">Our Commitment</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-10">
              The Standard <br />
              <span className="text-brand-accent-orange">Of Quality.</span>
            </h2>
            
            <div className="space-y-10">
              {features.map((f, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className={`w-12 h-12 rounded-2xl bg-brand-bone flex items-center justify-center shrink-0 group-hover:bg-brand-accent-orange group-hover:text-white transition-all duration-300`}>
                    <span className="text-sm font-bold">{f.id}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 tracking-tight">{f.title}</h4>
                    <p className="text-brand-primary/60 leading-relaxed max-w-md">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
    </main>
  );
}
