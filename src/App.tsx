import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ArrowRight, Instagram, Linkedin, Mail, 
  Palette, Monitor, PenTool, Layout, Star, ChevronRight, CheckCircle2,
  Video, Sparkles
} from 'lucide-react';

/* --- GENERATED ASSETS --- */
import heroImg from './assets/images/workspace_hero_1779520822992.png';
import portBrandImg from './assets/images/portfolio_brand_1779520840531.png';
import portWebImg from './assets/images/portfolio_web_1779520860316.png';
import adCreativeImg from './assets/images/ad_creative_1_1779520874849.png';

/* --- NAVBAR --- */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['Services', 'About', 'Work', 'Ads Showcase', 'Testimonials'];

  return (
    <nav className="fixed w-full bg-tallulah-50/90 backdrop-blur-md z-50 border-b border-tallulah-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl tracking-wide text-tallulah-900">Tallulah.</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-slate-600 hover:text-tallulah-700 transition-colors">
                {link}
              </a>
            ))}
            <a href="#contact" className="px-6 py-2.5 bg-tallulah-900 text-white text-sm font-medium rounded hover:bg-tallulah-800 transition-all shadow-sm">
              Let's Talk
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-tallulah-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-tallulah-50 rounded"
                >
                  {link}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center mt-4 px-6 py-3 bg-tallulah-900 text-white font-medium rounded">
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* --- HERO --- */
function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-tallulah-200 text-tallulah-800 text-xs font-semibold tracking-wider uppercase mb-6">
              Creative Design Studio
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl leading-tight text-slate-900 mb-6">
              We Build It. <span className="block md:inline">We Run It.</span> <span className="italic text-tallulah-700">You Grow.</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 mb-8 font-light leading-relaxed">
              We build elegant, high-converting brands and digital experiences for modern entrepreneurs. Elevate your presence and captivate your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" className="inline-flex justify-center items-center px-8 py-3.5 bg-tallulah-900 text-white rounded text-base font-medium hover:bg-tallulah-800 transition-colors shadow-lg shadow-tallulah-900/20">
                View Our Services <ArrowRight size={18} className="ml-2" />
              </a>
              <a href="#work" className="inline-flex justify-center items-center px-8 py-3.5 bg-white text-tallulah-900 border border-tallulah-200 rounded text-base font-medium hover:bg-tallulah-50 transition-colors">
                Explore Portfolio
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-tallulah-900/10"
          >
            <div className="absolute inset-0 bg-tallulah-900/10 mix-blend-multiply rounded-2xl z-10" />
            <img 
              src={heroImg} 
              alt="Creative workspace at Tallulah Designs" 
              className="w-full h-full object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* --- ABOUT --- */
function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl text-slate-900 mb-6">Our Mission</h2>
          <p className="text-xl text-slate-600 font-light leading-relaxed mb-10">
            At Tallulah Designs, we believe that beautiful aesthetics deeply influence perception and drive success. We translate your passion into a refined visual identity that not only looks stunning but strategically positions you as an industry leader.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-tallulah-100">
            {[ 
              { number: '150+', label: 'Brands Launched' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '5', label: 'Years Experience' },
              { number: '12+', label: 'Design Awards' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-3xl text-tallulah-700 mb-2">{stat.number}</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- SERVICES --- */
const services = [
  {
    icon: <Palette size={24} />,
    title: 'Brand Identity',
    desc: 'Comprehensive visual identities including logo design, color palettes, typography, and brand guidelines to clarify your message.'
  },
  {
    icon: <Monitor size={24} />,
    title: 'Web Design',
    desc: 'Responsive, user-centric websites that beautifully showcase your offerings and create frictionless paths to conversion.'
  },
  {
    icon: <Layout size={24} />,
    title: 'Print & Packaging',
    desc: 'Tactile marketing materials, elegant stationery, and sophisticated product packaging that leaves a lasting impression.'
  },
  {
    icon: <PenTool size={24} />,
    title: 'Digital Content',
    desc: 'Social media templates, ad creatives, and digital assets designed to engage your audience and build brand affinity.'
  }
];

function Services() {
  return (
    <section id="services" className="py-24 bg-tallulah-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-tallulah-700 font-semibold tracking-wider uppercase text-sm">Capabilities</span>
          <h2 className="font-serif text-4xl text-slate-900 mt-3 mb-4">What We Do Best</h2>
          <p className="text-slate-600">Tailored design solutions that elevate your business from every angle.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-tallulah-100 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-tallulah-100 text-tallulah-700 rounded-lg flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
              <a href="#contact" className="inline-flex items-center text-sm font-medium text-tallulah-700 hover:text-tallulah-900">
                Learn more <ChevronRight size={16} className="ml-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- PORTFOLIO --- */
function Portfolio() {
  return (
    <section id="work" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-tallulah-700 font-semibold tracking-wider uppercase text-sm">Selected Work</span>
            <h2 className="font-serif text-4xl text-slate-900 mt-3">Featured Projects</h2>
          </div>
          <a href="#work" className="mt-4 md:mt-0 inline-flex items-center font-medium text-tallulah-800 hover:text-tallulah-900 group">
            View All Work <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Item 1 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl mb-6 relative bg-tallulah-100 aspect-[4/3]">
              <img 
                src={portBrandImg} 
                alt="Artisan Coffee Brand Mockup" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif text-slate-900 mb-2 group-hover:text-tallulah-700 transition-colors">Lumière Roasters</h3>
                <p className="text-slate-500">Brand Identity, Packaging</p>
              </div>
            </div>
          </div>
          {/* Item 2 */}
          <div className="group cursor-pointer md:mt-12">
            <div className="overflow-hidden rounded-xl mb-6 relative bg-tallulah-100 aspect-[4/3]">
              <img 
                src={portWebImg} 
                alt="Modern Tablet Web Design UI" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 shadow-inner"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif text-slate-900 mb-2 group-hover:text-tallulah-700 transition-colors">Aura Wellness</h3>
                <p className="text-slate-500">UX/UI, Web Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- ADS SHOWCASE --- */
function AdsShowcase() {
  return (
    <section id="ads-showcase" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] rounded-full bg-tallulah-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[500px] h-[500px] rounded-full bg-gold-500/10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold-400 font-semibold tracking-wider uppercase text-sm">Performance Marketing</span>
            <h2 className="font-serif text-4xl mt-3 mb-6">Scroll-Stopping Meta Ads</h2>
            <p className="text-slate-300 text-lg font-light leading-relaxed mb-8">
              We engineer ad creatives that stop thumbs and start conversations. Targeted at small business owners and entrepreneurs, our visually distinct Meta ad designs cut through the noise, matching strong "Elevate Your Brand" hooks with exquisite aesthetics.
            </p>
            <ul className="space-y-4 mb-10">
              {['A/B Tested Creative Formats', 'Bold, Action-Oriented Copy', 'High-Converting Layouts', 'Brand-Consistent Aesthetics'].map((item, i) => (
                <li key={i} className="flex items-center text-slate-200">
                  <CheckCircle2 size={20} className="text-gold-400 mr-3" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex justify-center items-center px-8 py-3.5 bg-gold-500 text-slate-900 rounded text-base font-medium hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20">
              Start Your Campaign
            </a>
          </div>
          
          <div className="relative">
            {/* Phone/Feed Mockup Container */}
            <div className="relative mx-auto w-full max-w-sm rounded-3xl border-[8px] border-slate-800 bg-slate-900 shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-tallulah-600 flex items-center justify-center font-serif text-xs">TD</div>
                  <div className="text-xs font-semibold">Tallulah Designs <span className="block text-[10px] text-slate-400 font-normal">Sponsored</span></div>
                </div>
              </div>
              <div className="p-3 text-sm text-slate-200">
                Are you ready to elevate your brand? 🎨✨ Let your visual identity speak volumes. See how we help entrepreneurs stand out.
              </div>
              <div className="relative aspect-square bg-slate-800">
                 <img 
                    src={adCreativeImg} 
                    alt="Elevate Your Brand Ad Creative" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                 />
              </div>
              <div className="bg-slate-800/50 p-4 pb-5 rounded-b-2xl">
                <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">tallulahdesigns.com</div>
                <div className="flex justify-between items-center">
                  <div className="font-semibold">Elevate Your Brand</div>
                  <div className="px-4 py-1.5 bg-slate-700 text-xs rounded text-white font-medium">Learn More</div>
                </div>
              </div>
            </div>
            
            {/* Floating decoration */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-8 top-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center space-x-3 text-slate-900">
                <div className="bg-green-100 p-2 rounded-full"><ArrowRight size={20} className="text-green-600 -rotate-45" /></div>
                <div>
                  <div className="text-xs text-slate-500 font-medium uppercase">Click-Through Rate</div>
                  <div className="font-bold text-lg">+42% Growth</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- TESTIMONIALS --- */
const testimonials = [
  {
    quote: "Tallulah Designs completely transformed our brand. Their keen eye for feminine elegance perfectly captured the essence of our boutique, resulting in a 40% increase in online sales within months.",
    name: "Sarah Jenkins",
    role: "Founder, Bloom Boutique"
  },
  {
    quote: "The ad creatives they produced for our Meta campaigns were nothing short of brilliant. 'Scroll-stopping' is an understatement. They truly understand what modern audiences want to see.",
    name: "Elena Rostova",
    role: "CMO, Radiance Skincare"
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-tallulah-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-tallulah-700 font-semibold tracking-wider uppercase text-sm">Client Love</span>
          <h2 className="font-serif text-4xl text-slate-900 mt-3">Words From Our Clients</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm relative">
              <Star className="text-gold-400 absolute top-8 right-8" size={32} fill="currentColor" opacity={0.2} />
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#d4af37" color="#d4af37" />
                ))}
              </div>
              <p className="text-lg text-slate-700 font-serif leading-relaxed mb-8 relative z-10 font-italic">
                "{t.quote}"
              </p>
              <div>
                <div className="font-medium text-slate-900">{t.name}</div>
                <div className="text-sm text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --- CONTACT --- */
function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const servicesList = [
    { id: 'website_design', label: 'Website Design' },
    { id: 'meta_ads', label: 'Meta Ads' },
    { id: 'ai_image_generation', label: 'AI Image Generation' },
    { id: 'ai_video_generation', label: 'AI Video Generation' }
  ];

  const handleToggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || selectedServices.length === 0) {
      return;
    }

    setStatus('submitting');

    const selectedLabels = selectedServices.map(id => {
      const match = servicesList.find(s => s.id === id);
      return match ? match.label : id;
    });

    const interestedInStr = selectedLabels.join(', ') + (message ? ` | Notes: ${message}` : '');

    try {
      await fetch('https://script.google.com/macros/s/AKfycbxY93wJ-XrXsV8vag9swI-m0j4Gucycuo9ehlS_njC29RoyuQ1ZucAwyT3S-Pbs_wDF/exec', {
        method: 'POST',
        mode: 'no-cors', // ensures standard non-CORS redirects do not block the submission flow in browsers
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({
          'name': name,
          'email': email,
          'interested in': interestedInStr
        })
      });
      
      setStatus('success');
      setName('');
      setEmail('');
      setSelectedServices([]);
      setMessage('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-tallulah-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20 text-white flex flex-col justify-center relative">
              {/* Deco pattern */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              
              <div className="relative z-10">
                <h2 className="font-serif text-4xl lg:text-5xl leading-tight mb-6">Let's craft something beautiful together.</h2>
                <p className="text-tallulah-200 text-lg mb-12 max-w-md font-light">
                  Ready to elevate your brand? Fill out the form, and our creative team will get back to you within 24 hours.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center text-tallulah-50">
                    <Mail className="mr-4 text-tallulah-300" size={20} />
                    hello@tallulahdesigns.com
                  </div>
                  <div className="flex items-center text-tallulah-50">
                    <Instagram className="mr-4 text-tallulah-300" size={20} />
                    @tallulah.designs
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-tallulah-50 p-12 lg:p-20 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="font-serif text-2xl text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-600 max-w-sm mx-auto mb-8">
                      Thank you for reaching out to Tallulah Designs. We've received your details and will get back to you shortly!
                    </p>
                    <button 
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 bg-tallulah-900 text-white text-sm font-medium rounded hover:bg-tallulah-800 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-tallulah-200 focus:outline-none focus:ring-2 focus:ring-tallulah-500 focus:border-transparent bg-white shadow-sm" 
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-tallulah-200 focus:outline-none focus:ring-2 focus:ring-tallulah-500 focus:border-transparent bg-white shadow-sm" 
                        placeholder="jane@example.com"
                      />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-slate-700 mb-2">Interested In (Select one or more)</span>
                      <div className="grid grid-cols-2 gap-3">
                        {servicesList.map((service) => {
                          const isSelected = selectedServices.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => handleToggleService(service.id)}
                              className={`flex items-center space-x-2.5 p-3 rounded-lg border text-left transition-all ${
                                isSelected
                                  ? 'border-tallulah-600 bg-tallulah-100 text-tallulah-900 shadow-sm ring-1 ring-tallulah-600'
                                  : 'border-tallulah-200 bg-white text-slate-600 hover:border-tallulah-300 hover:bg-tallulah-50/50'
                              }`}
                            >
                              <div className={`w-4 h-4 rounded flex items-center justify-center border font-sans text-[10px] leading-none shrink-0 ${
                                isSelected ? 'bg-tallulah-700 border-tallulah-700 text-white' : 'border-slate-300 bg-white'
                              }`}>
                                {isSelected && "✓"}
                              </div>
                              <span className="text-xs font-medium leading-tight">{service.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Notes / Additional Details (Optional)</label>
                      <textarea 
                        id="message" 
                        rows={3} 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-tallulah-200 focus:outline-none focus:ring-2 focus:ring-tallulah-500 focus:border-transparent bg-white shadow-sm resize-none text-sm" 
                        placeholder="Tell us more about your timeline, vision or targets..."
                      ></textarea>
                    </div>
                    
                    {status === 'error' && (
                      <p className="text-sm text-rose-600 font-medium bg-rose-50 p-3 rounded-lg">
                        Oops! Something went wrong while sending your inquiry. Please try again.
                      </p>
                    )}

                    <button 
                      type="submit" 
                      disabled={status === 'submitting' || selectedServices.length === 0}
                      className="w-full py-4 bg-tallulah-900 text-white rounded-lg font-medium hover:bg-tallulah-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center whitespace-nowrap"
                    >
                      {status === 'submitting' ? 'Sending Message...' : selectedServices.length === 0 ? 'Select a Service to Contact Us' : 'Send Message'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- FOOTER --- */
function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <span className="font-serif text-3xl text-white mb-6 block">Tallulah.</span>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              A bespoke creative design studio empowering modern entrepreneurs through elevated branding, web design, and digital content.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-tallulah-900 hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-tallulah-900 hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Brand Identity</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Print & Packaging</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Content</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Tallulah Designs. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* --- MAIN APP --- */
export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <AdsShowcase />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
