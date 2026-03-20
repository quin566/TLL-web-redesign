import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Heart, 
  Users, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle2, 
  ChevronDown, 
  Instagram, 
  Facebook, 
  Menu, 
  X,
  ArrowRight,
  Clock,
  Award,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants ---
const BUSINESS_NAME = "The Love Lens By Ariana";
const LOCATION = "Arizona";
const PHONE = "(480) 555-0123";
const ADDRESS = "Available Across Arizona + Beyond";
const EMAIL = "hello@thelovelens.com";

const SERVICES = [
  {
    title: "Wedding Photography",
    description: "Timeless coverage of your special day, capturing every tear, laugh, and dance move in stunning detail.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Engagement Sessions",
    description: "Celebrate your love story with a relaxed, personalized session at your favorite local spots.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Family Portraits",
    description: "Beautifully composed family sessions that capture the unique bond and personality of your loved ones.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Senior Portraits",
    description: "Stand out with professional senior photos that reflect your style and achievements as you head into your next chapter.",
    icon: Award,
    image: "https://images.unsplash.com/photo-1523240715630-9918c13d190c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Event Coverage",
    description: "From galas to intimate celebrations, we provide comprehensive documentation of your most important events.",
    icon: Calendar,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800"
  }
];

const TESTIMONIALS = [
  {
    text: "Ariana captured our wedding day so perfectly. She has an eye for the small moments that we'll cherish forever.",
    author: "Sarah & Mark"
  },
  {
    text: "The best family session we've ever had. She was so patient with our kids and the photos are stunning.",
    author: "Jennifer T."
  },
  {
    text: "Professional, kind, and incredibly talented. Ariana made me feel so comfortable during my senior portraits.",
    author: "Michael R."
  }
];

const FAQS = [
  {
    q: "How far in advance should I book?",
    a: "For weddings, we recommend booking 9-12 months in advance. For portraits and family sessions, 4-6 weeks is usually sufficient, though fall dates fill up quickly!"
  },
  {
    q: "What does a typical session include?",
    a: "Every session includes a pre-shoot consultation, professional editing, an online gallery for viewing and downloading, and a print release. Wedding packages also include a second photographer."
  },
  {
    q: "Do you travel outside of Arizona?",
    a: "Absolutely! While we love shooting in Arizona, we frequently travel across the Southwest and are available for destination weddings worldwide."
  },
  {
    q: "What is your pricing structure?",
    a: "Our portrait sessions start at $350, and wedding collections begin at $2,800. We offer various tiers to fit different needs and budgets."
  },
  {
    q: "Where do you recommend shooting?",
    a: "We have a curated list of hidden gems across the state, from desert landscapes to urban settings, which we share with clients during planning!"
  },
  {
    q: "Do you offer a satisfaction guarantee?",
    a: "We strive for perfection. If you aren't thrilled with your gallery, we offer a complimentary re-shoot for portrait sessions to ensure you love your final images."
  },
  {
    q: "Is a contract required?",
    a: "Yes, we require a signed contract and a non-refundable retainer to secure your date. This protects both parties and ensures a professional experience."
  },
  {
    q: "Why choose The Love Lens By Ariana?",
    a: "We don't just take photos; we tell stories. Our approach is rooted in connection, ensuring you feel comfortable so your true personality shines through."
  }
];

const PRICING = [
  {
    name: "The Mini",
    price: "350",
    features: ["30 Minute Session", "15 High-Res Digital Files", "Online Gallery", "Print Release", "1 Location"],
    cta: "Book Mini"
  },
  {
    name: "The Standard",
    price: "550",
    features: ["60 Minute Session", "40 High-Res Digital Files", "Online Gallery", "Print Release", "2 Locations", "Outfit Change"],
    cta: "Book Standard",
    popular: true
  },
  {
    name: "The Heirloom",
    price: "850",
    features: ["90 Minute Session", "All Best Digital Files", "Online Gallery", "Print Release", "Multiple Locations", "Unlimited Outfit Changes", "11x14 Fine Art Print"],
    cta: "Book Heirloom"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="text-primary w-6 h-6" />
          <span className="font-serif text-2xl tracking-tight text-primary uppercase">The Love Lens</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#services" className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary hover:opacity-60 transition-opacity">Services</a>
          <a href="#pricing" className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary hover:opacity-60 transition-opacity">Investment</a>
          <a href="#testimonials" className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary hover:opacity-60 transition-opacity">Reviews</a>
          <a href="#contact" className="btn-primary !py-3 !px-6">Get in Touch</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-paper border-t border-primary/10 p-8 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Services</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Investment</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Reviews</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="btn-primary">Get in Touch</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-secondary/30">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000" 
        alt="Background" 
        className="w-full h-full object-cover opacity-30"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-paper/80 via-paper/40 to-transparent"></div>
    </div>
    <div className="max-w-7xl mx-auto px-8 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="lg:col-span-6 z-20"
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
          <MapPin size={12} />
          Based in Arizona + Beyond
        </div>
        <h1 className="text-6xl md:text-8xl font-serif leading-[0.95] mb-8 text-accent text-balance">
          Helping couples capture <span className="italic text-primary">love</span> in its most honest form.
        </h1>
        <p className="text-xl text-accent/80 mb-10 max-w-lg leading-relaxed">
          Premium photography specializing in emotional, cinematic, and natural photos for couples who value connection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="btn-primary group">
            Document Your Love
            <ArrowRight size={16} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="btn-outline">View Portfolio</button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="lg:col-span-6 relative hidden lg:block"
      >
        <div className="aspect-[4/5] overflow-hidden rounded-[40px] shadow-2xl rotate-2">
          <img 
            src="https://images-pw.pixieset.com/site/Byy7X1/PVVWeG/IMG_2655-48419aa8-1500.jpg" 
            alt="Arizona Sunset Photography" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-8 -left-8 glass p-8 rounded-3xl shadow-xl -rotate-3 max-w-[260px]">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-primary text-primary" />)}
          </div>
          <p className="font-serif italic text-primary text-lg leading-tight mb-3">"The best photographer in Arizona, hands down."</p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">— Sarah J.</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const StatsBar = () => (
  <section className="py-16 bg-white border-y border-primary/5">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        {[
          { label: "Years in Business", value: "8" },
          { label: "Sessions Captured", value: "450+" },
          { label: "Star Rating", value: "4.9", icon: true },
          { label: "Google Reviews", value: "124" }
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              <span className="text-5xl font-serif text-primary">{stat.value}</span>
              {stat.icon && <Star size={24} className="fill-primary text-primary opacity-20" />}
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BioSection = () => (
  <section className="py-32 bg-paper">
    <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-[40px] shadow-2xl">
          <img 
            src="https://images-pw.pixieset.com/site/Byy7X1/1OLAK8/IMG_5836-ea6d6e3a-1500.jpg" 
            alt="Ariana" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -top-10 -right-10 w-48 h-48 border-2 border-primary/10 rounded-full -z-10 hidden lg:block"></div>
      </div>
      <div>
        <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Meet Your Photographer</h5>
        <h2 className="text-6xl font-serif mb-10 text-primary">Hi, I'm Ariana!</h2>
        <div className="space-y-8 text-primary/70 leading-relaxed text-xl">
          <p>I’m a Couples Photographer capturing love in its most intimate form across Arizona + beyond. I work with couples celebrating engagements, planning elopements, or simply wanting to document this season of love.</p>
          <p>I specialize in emotional, cinematic, and natural photos for couples who want their photos to feel real, intimate, and true to who they are. Nothing overly posed or forced, just genuine connection.</p>
          <p>My approach is centered on connection, movement, and storytelling. I believe the most powerful photos are the ones that feel like you.</p>
        </div>
        <button className="btn-outline mt-12">Learn More About Me</button>
      </div>
    </div>
  </section>
);

const ServicesGrid = () => (
  <section id="services" className="py-32 bg-secondary/20">
    <div className="max-w-7xl mx-auto px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
        <div className="max-w-2xl">
          <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">All Things Couples</h5>
          <h2 className="text-6xl font-serif text-primary">What I Offer</h2>
        </div>
        <p className="text-primary/60 max-w-sm leading-relaxed text-lg italic">Every session is guided, relaxed, and centered around connection so you never feel stiff or awkward.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {SERVICES.map((service, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="card-premium group overflow-hidden"
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 glass p-4 rounded-2xl">
                <service.icon className="text-primary" size={24} />
              </div>
            </div>
            <div className="p-10">
              <h3 className="text-3xl font-serif mb-4 text-primary">{service.title}</h3>
              <p className="text-primary/60 leading-relaxed mb-8 text-lg">{service.description}</p>
              <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2 group/btn">
                Learn More
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section className="py-32 bg-white">
    <div className="max-w-7xl mx-auto px-8">
      <div className="text-center mb-24">
        <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">The Experience</h5>
        <h2 className="text-6xl font-serif text-primary">How It Works</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-16 relative">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-primary/5 -translate-y-1/2 z-0"></div>
        {[
          { step: "01", title: "Consult & Book", desc: "We'll chat about your vision, choose a stunning location, and secure your date with a contract.", icon: FileText },
          { step: "02", title: "The Session", desc: "Relax and have fun! We'll guide you through natural poses and capture those candid, soulful moments.", icon: Camera },
          { step: "03", title: "Final Gallery", desc: "Receive your professionally edited, high-resolution digital gallery within 2-4 weeks to cherish forever.", icon: Heart }
        ].map((item, i) => (
          <div key={i} className="relative z-10 text-center bg-white px-6">
            <div className="w-20 h-20 bg-primary text-white rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/20">
              <item.icon size={32} />
            </div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-4 block opacity-40">{item.step}</span>
            <h3 className="text-3xl font-serif mb-4 text-primary">{item.title}</h3>
            <p className="text-primary/60 leading-relaxed text-lg">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Approach = () => (
  <section className="py-32 bg-accent text-paper overflow-hidden">
    <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
      <div>
        <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">My Philosophy</h5>
        <h2 className="text-6xl font-serif mb-10 leading-tight">Authentic moments, <br /><span className="italic text-primary">artfully</span> captured.</h2>
        <div className="space-y-10">
          {[
            { title: "Connection First", desc: "I focus on the bond between you, creating space for real emotions to surface naturally." },
            { title: "Cinematic Light", desc: "I chase the golden hour and use light to create mood, depth, and a timeless feel." },
            { title: "Soulful Editing", desc: "Every photo is hand-edited to preserve true-to-life colors with a refined, artistic touch." }
          ].map((item, i) => (
            <div key={i} className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="text-primary" size={20} />
              </div>
              <div>
                <h4 className="text-xl font-serif mb-2">{item.title}</h4>
                <p className="text-paper/60 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="aspect-square rounded-[60px] overflow-hidden rotate-3 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200" 
            alt="Photography Approach" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="py-32 bg-secondary/30">
    <div className="max-w-7xl mx-auto px-8">
      <div className="text-center mb-24">
        <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Investment</h5>
        <h2 className="text-6xl font-serif text-primary">Simple, Transparent Pricing</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {PRICING.map((tier, i) => (
          <div 
            key={i} 
            className={`bg-white p-12 rounded-[48px] border border-primary/5 transition-all duration-700 ${tier.popular ? 'shadow-2xl -translate-y-4 relative' : 'hover:shadow-xl'}`}
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]">
                Most Popular
              </div>
            )}
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/40 mb-10">{tier.name}</h3>
            <div className="flex items-baseline gap-1 mb-12">
              <span className="text-6xl font-serif text-primary">${tier.price}</span>
              <span className="text-primary/40 text-xs uppercase tracking-widest">/ session</span>
            </div>
            <ul className="space-y-6 mb-12 border-t border-primary/5 pt-10">
              {tier.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-4 text-base text-primary/70 font-body-serif italic">
                  <CheckCircle2 size={16} className="text-primary shrink-0 opacity-40" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`w-full py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-500 ${tier.popular ? 'bg-primary text-white hover:bg-accent shadow-lg shadow-primary/20' : 'border border-primary/20 text-primary hover:bg-primary/5'}`}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="testimonials" className="py-32 bg-paper overflow-hidden">
    <div className="max-w-5xl mx-auto px-8 text-center">
      <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-16">Kind Words</h5>
      <div className="space-y-24">
        {TESTIMONIALS.map((t, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="text-primary/10 text-9xl font-serif absolute -top-12 left-1/2 -translate-x-1/2 select-none">“</div>
            <p className="text-4xl md:text-5xl font-serif italic text-primary leading-[1.2] mb-10 relative z-10">"{t.text}"</p>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-8 bg-primary/20"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/50">— {t.author}</span>
              <div className="h-px w-8 bg-primary/20"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-secondary/20">
      <div className="max-w-3xl mx-auto px-8">
        <div className="text-center mb-20">
          <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Common Questions</h5>
          <h2 className="text-5xl font-serif text-primary">Everything You Need to Know</h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-[24px] border border-primary/5 overflow-hidden transition-all duration-500 hover:shadow-lg">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 text-left flex items-center justify-between hover:bg-paper transition-colors"
              >
                <span className="font-serif text-2xl text-primary">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center transition-transform duration-500 ${openIndex === i ? 'rotate-180 bg-primary text-white' : 'text-primary'}`}>
                  <ChevronDown size={16} />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-primary/60 text-lg leading-relaxed border-t border-primary/5 font-body-serif italic">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => (
  <section id="contact" className="py-32 bg-secondary">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid lg:grid-cols-2 gap-24 items-start">
        <div>
          <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Ready to Connect?</h5>
          <h2 className="text-7xl font-serif mb-10 text-primary leading-[1.1]">Let's Capture <br /><span className="italic">Your Magic.</span></h2>
          <p className="text-xl text-primary/70 mb-16 leading-relaxed max-w-md">
            Ready to book or have a few more questions? Fill out the form and I'll get back to you within 24 hours. I can't wait to hear your story!
          </p>
          
          <div className="space-y-10">
            <div className="flex items-center gap-8 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-1">Call or Text</p>
                <p className="text-lg font-bold uppercase tracking-widest text-primary">{PHONE}</p>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-1">Email Us</p>
                <p className="text-lg font-bold uppercase tracking-widest text-primary">{EMAIL}</p>
              </div>
            </div>
            <div className="flex items-center gap-8 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-1">Our Studio</p>
                <p className="text-lg font-bold uppercase tracking-widest text-primary">{ADDRESS}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-paper p-16 rounded-[64px] border border-primary/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
          <form className="space-y-10 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary transition-colors font-body-serif text-lg" placeholder="Jane Doe" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Phone Number</label>
                <input type="tel" className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary transition-colors font-body-serif text-lg" placeholder="(480) 000-0000" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary transition-colors font-body-serif text-lg" placeholder="jane@example.com" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Session Type</label>
              <select className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary transition-colors font-body-serif text-lg appearance-none text-primary/60">
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Family Portraits</option>
                <option>Senior Portraits</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Your Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary transition-colors font-body-serif text-lg" placeholder="Tell me about your vision..."></textarea>
            </div>
            <button className="btn-primary w-full !py-6 shadow-2xl shadow-primary/30">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-accent text-paper py-32">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
        <div className="space-y-10">
          <div className="flex items-center gap-3">
            <Camera className="text-primary w-8 h-8" />
            <span className="font-serif text-3xl uppercase tracking-tight">The Love Lens</span>
          </div>
          <p className="text-paper/60 leading-relaxed font-body-serif italic text-lg">
            Premium photography services across Arizona + beyond. Capturing life's most precious moments with soul and authenticity.
          </p>
          <div className="flex gap-8">
            <a href="#" className="w-12 h-12 rounded-full border border-paper/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-500"><Instagram size={20} /></a>
            <a href="#" className="w-12 h-12 rounded-full border border-paper/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-500"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 opacity-40">Navigation</h4>
          <ul className="space-y-6 text-xs uppercase tracking-[0.2em] font-bold text-paper/80">
            <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="#pricing" className="hover:text-primary transition-colors">Investment</a></li>
            <li><a href="#testimonials" className="hover:text-primary transition-colors">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 opacity-40">Service Area</h4>
          <ul className="space-y-6 text-base font-body-serif italic text-paper/60">
            <li>Phoenix Metro Area</li>
            <li>Scottsdale & Sedona</li>
            <li>Flagstaff & Tucson</li>
            <li>Available Worldwide</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-10 opacity-40">Contact</h4>
          <ul className="space-y-6 text-base font-body-serif italic text-paper/60">
            <li className="flex items-center gap-3"><Phone size={16} className="text-primary" /> {PHONE}</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-primary" /> {EMAIL}</li>
            <li className="flex items-start gap-3"><MapPin size={16} className="text-primary shrink-0" /> {ADDRESS}</li>
          </ul>
        </div>
      </div>

      <div className="pt-16 border-t border-paper/10 flex flex-col md:row items-center justify-between gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-paper/30">
        <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-paper transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-paper transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <StatsBar />
      <BioSection />
      <ServicesGrid />
      <HowItWorks />
      <Approach />
      <Pricing />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  );
}
