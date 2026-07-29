import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  FileText, 
  Package, 
  BarChart2, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  PlayCircle
} from "lucide-react";
import heroDashboard from "../../assets/hero-dashboard.png";
import { Link } from "react-router-dom";
import BlurText from "../../components/ui/BlurText";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                New: AI-Powered GST Reconciliation 
              </div>
              <BlurText
                text="Simplify Your Billing with Flyfour Infotech"
                tag="h1"
                className="text-5xl lg:text-6xl font-poppins font-extrabold leading-tight mb-6 adaptive-text"
                delay={100}
                animateBy="words"
                direction="top"
              />
              <p className="text-xl text-slate-700 leading-relaxed mb-10 max-w-xl text-shadow-sm font-medium">
                All-in-one GST billing, invoicing, and inventory management software designed for growing Indian businesses.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/demo" className="btn-primary flex items-center gap-2 shadow-xl shadow-primary/20">
                  Get Free Demo <ArrowRight size={18} />
                </Link>
                <Link to="/demo" className="btn-secondary flex items-center gap-2">
                  <PlayCircle size={18} /> Start Free Trial
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-bold">Joined by 10,000+</p>
                  <p className="text-muted">businesses across India</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full transform scale-75" />
              <img 
                src={heroDashboard} 
                alt="Dashboard Mockup" 
                className="rounded-2xl shadow-2xl border border-white/20 animate-float"
                style={{ willChange: 'transform' }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/50 py-24 border-y border-white/20">
        <div className="section-container text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4 adaptive-text">Powerful Features to Grow Your Business</h2>
          <p className="text-muted max-w-2xl mx-auto">Everything you need to manage your billing, inventory, and compliance in one place.</p>
        </div>
        
        <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-0">
          {[
            {
              icon: <CheckCircle2 className="text-primary" size={32} />,
              title: "GST Billing & Compliance",
              desc: "Generate professional GST-ready invoices in seconds with automatic tax calculation."
            },
            {
              icon: <FileText className="text-primary" size={32} />,
              title: "Invoice Generation",
              desc: "Create, customize and send professional invoices directly to customers via email or WhatsApp."
            },
            {
              icon: <Package className="text-primary" size={32} />,
              title: "Inventory Management",
              desc: "Track stock levels in real-time, set low stock alerts, and manage product variants."
            },
            {
              icon: <BarChart2 className="text-primary" size={32} />,
              title: "Sales Reports & Analytics",
              desc: "Identify trends and make informed decisions with comprehensive sales and tax reports."
            },
            {
              icon: <Users className="text-primary" size={32} />,
              title: "Multi-user Access",
              desc: "Collaborate with your team with role-based access control and activity logs."
            },
            {
              icon: <ShieldCheck className="text-primary" size={32} />,
              title: "Cloud Backup & Security",
              desc: "Your data is safe with enterprise-grade encryption and automated cloud backups."
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="p-8 bg-slate-50/80 rounded-2xl hover:bg-white hover:shadow-xl transition-shadow border border-slate-100"
            >
              <div className="mb-6 p-3 bg-white w-fit rounded-xl shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl mb-4">{feature.title}</h3>
              <p className="text-muted leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white/40">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 adaptive-text">How It Works</h2>
            <p className="text-muted">Start billing in 3 simple steps</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-[45px] left-[20%] right-[20%] h-0.5 bg-dashed border-t-2 border-primary/20 -z-10" />
            
            {[
              { step: 1, title: "Sign Up", desc: "Create your account in 30 seconds. No credit card required." },
              { step: 2, title: "Set Up Business", desc: "Add your business details, logo, and inventory items." },
              { step: 3, title: "Start Billing", desc: "Start creating GST compliant invoices instantly." }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/20">
                  {item.step}
                </div>
                <h3 className="text-xl mb-4">{item.title}</h3>
                <p className="text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white/50 border-y border-white/20">
        <div className="section-container text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4 adaptive-text">Trusted by Thousands</h2>
          <p className="text-muted">What our customers say about us</p>
        </div>
        
        <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-0">
          {[
            {
              name: "Rahul Sharma",
              role: "Retail Shop Owner",
              content: "Flyfour has completely changed how I handle my shop's billing. It's fast, reliable, and GST compliance is now a breeze."
            },
            {
              name: "Priya Patel",
              role: "Wholesaler",
              content: "The inventory management feature is a lifesaver. I always know exactly what's in stock across all my warehouses."
            },
            {
              name: "Amit Verma",
              role: "Service Provider",
              content: "Creating professional invoices for my clients takes seconds now. The mobile app helps me manage business on the go."
            }
          ].map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="p-8 glass bg-slate-50/50 rounded-2xl border border-slate-100"
            >
              <div className="flex gap-1 text-orange-400 mb-6">
                {[1, 2, 3, 4, 5].map((s) => <CheckCircle2 key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="italic text-slate-700 mb-8 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {testimonial.name[0]}
                </div>
                <div className="text-left">
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-3xl p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
            <h2 className="text-3xl lg:text-5xl font-bold mb-8 relative z-10 leading-tight">
              Take Control of Your Business <br className="hidden md:block" /> Billing Today
            </h2>
            <p className="text-primary-foreground/80 text-xl max-w-2xl mx-auto mb-10 relative z-10">
              Join thousands of successful businesses using Flyfour Infotech to simplify their operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Link to="/demo" className="px-8 py-4 bg-white text-primary rounded-xl font-bold hover:bg-slate-50 transition-all shadow-lg text-lg">
                Start 14-Day Free Trial
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-primary-dark/50 text-white border border-white/30 rounded-xl font-bold hover:bg-primary-dark transition-all text-lg backdrop-blur-sm">
                Talk to Sales
              </Link>
            </div>
            <p className="mt-8 text-sm text-primary-foreground/60 relative z-10">No credit card required • Cancel anytime</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
