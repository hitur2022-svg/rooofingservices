import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: "01",
      title: "Domestic Roofing",
      description: "Full-scale residential installations using slate, tile, and high-performance membranes. We specialize in traditional Berkshire aesthetics combined with modern weatherproofing.",
      image: "https://images.unsplash.com/photo-1635424710928-0544e8512eae?q=80&w=2071&auto=format&fit=crop",
      color: "text-brand-accent-orange",
      specs: ["Natural Slate", "Concrete Tiles", "Breathable Membranes", "Lead Work"]
    },
    {
      id: "02",
      title: "Flat Roof Systems",
      description: "Industrial-grade EPDM and GRP solutions engineered for longevity and zero maintenance. Perfect for extensions, garages, and commercial units.",
      image: "https://images.unsplash.com/photo-1621293954908-907159247fc8?q=80&w=2070&auto=format&fit=crop",
      color: "text-brand-accent-blue",
      specs: ["Firestone EPDM", "GRP Fiberglass", "Warm Roof Insulation", "Edge Trims"]
    },
    {
      id: "03",
      title: "Roofline & Guttering",
      description: "Precision-fitted fascias, soffits, and drainage systems that protect the structural integrity of your property from Reading's rainfall.",
      image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2070&auto=format&fit=crop",
      color: "text-brand-accent-teal",
      specs: ["UPVC Fascias", "Deep-flow Gutters", "Soffit Ventilation", "Dry Verge"]
    }
  ];

  return (
    <section className="py-40 bg-brand-primary text-white overflow-hidden min-h-screen">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="w-full lg:w-1/3 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Roofing Team" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1">
            <div className="max-w-2xl">
              <span className="technical-label mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-tight mb-8">
                Professional <br />
                <span className="text-brand-accent-orange">Roofing Services.</span>
              </h2>
              <p className="max-w-sm text-white/60 font-medium leading-relaxed">
                Combining traditional craftsmanship with modern materials to provide the best protection for your home.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center hover:bg-white/10 transition-all duration-500 border border-white/5"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className={`text-4xl font-display font-bold ${service.color}`}>{service.id}</span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold tracking-tight">{service.title}</h3>
                </div>
                <p className="text-white/70 max-w-md leading-relaxed mb-8 text-lg">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {service.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${service.color.replace('text-', 'bg-')}`}></div>
                      <span className="text-sm font-semibold text-white/50">{spec}</span>
                    </div>
                  ))}
                </div>

                <a href="tel:01180000000" className={`btn-primary !bg-white !text-brand-primary hover:!bg-brand-accent-orange hover:!text-white !px-8 !py-3 !text-sm`}>
                  Get a Free Quote
                </a>
              </div>
              <div className="w-full md:w-96 aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}
