import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="bg-transparent">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 blur-3xl -z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full" />
        </div>
        
        <div className="section-container relative z-10 text-center max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-7xl font-bold mb-8"
          >
            Revolutionizing Billing for <span className="text-primary italic">Every Business</span> in India
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 leading-relaxed"
          >
            Flyfour Infotech started with a simple observation: Indian small businesses were struggling with complex GST compliance and outdated billing methods. We set out to change that.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-transparent">
        <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-12 pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-white/70 rounded-3xl border border-white/20 shadow-sm"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
              <Target size={32} />
            </div>
            <h2 className="text-3xl mb-4">Our Mission</h2>
            <p className="text-lg text-muted leading-relaxed">
              To simplify GST billing and business management for every small and medium enterprise in India, enabling them to focus on growth while we handle the complexities of compliance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-white/70 rounded-3xl border border-white/20 shadow-sm"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-8">
              <Eye size={32} />
            </div>
            <h2 className="text-3xl mb-4">Our Vision</h2>
            <p className="text-lg text-muted leading-relaxed">
              To become India's leading and most trusted provider of billing and retail technology software, empowering 1 million+ businesses with smart digital tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Why Choose Flyfour?</h2>
            <p className="text-muted">Built by experts, loved by businesses</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Zap size={24} className="text-orange-500" />,
                title: "Incredibly Fast",
                desc: "High-performance software that works at the speed of your business."
              },
              { 
                icon: <ShieldCheck size={24} className="text-blue-500" />,
                title: "Reliable & Secure",
                desc: "Enterprise-grade security and 99.9% uptime for your peace of mind."
              },
              { 
                icon: <Target size={24} className="text-emerald-500" />,
                title: "GST Compliant",
                desc: "Stay fully legal with automated tax calculations and report generation."
              },
              { 
                icon: <Zap size={24} className="text-purple-500" />,
                title: "Top-Tier Support",
                desc: "Dedicated support team available on phone, email, and WhatsApp."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all">
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="section-container bg-primary rounded-3xl p-12 lg:p-20 text-white grid grid-cols-1 md:grid-cols-3 gap-12 text-center uppercase tracking-widest">
          <div>
            <p className="text-5xl font-extrabold mb-2">10K+</p>
            <p className="text-primary-foreground/70 font-semibold">Active Users</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold mb-2">1M+</p>
            <p className="text-primary-foreground/70 font-semibold">Invoices Generated</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold mb-2">99.9%</p>
            <p className="text-primary-foreground/70 font-semibold">Uptime Guarantee</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
