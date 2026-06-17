import { motion } from "framer-motion";
import { 
  Database, 
  Smartphone, 
  Cloud, 
  LineChart, 
  Users2, 
  Receipt,
  Shield,
  Zap
} from "lucide-react";

const Features = () => {
  const sections = [
    {
      title: "GST-Ready Billing System",
      desc: "Designed specifically for the Indian market, our software handles SGST, CGST, and IGST calculations automatically. Generate HSN-compliant invoices and keep your business legal and safe.",
      icon: <Receipt size={40} className="text-primary" />,
      image: "https://images.unsplash.com/photo-1554224155-1696413575b8?auto=format&fit=crop&q=80&w=800",
      features: ["Auto tax calculation", "HSN/SAC lookups", "Custom bill formats", "GSTR-1, GSTR-3B reports"]
    },
    {
      title: "Real-time Inventory Tracking",
      desc: "Never run out of stock again. Monitor your inventory levels in real-time across multiple locations. Get automated low-stock alerts and manage product movements effortlessly.",
      icon: <Database size={40} className="text-primary" />,
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
      features: ["Batch & expiry tracking", "Low stock alerts", "Warehouse management", "Barcoding support"],
      reverse: true
    },
    {
      title: "Automated Financial Reports",
      desc: "Get insights into your business performance with just one click. Generate daily sales reports, monthly profit/loss statements, and yearly tax summaries automatically.",
      icon: <LineChart size={40} className="text-primary" />,
      image: "https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?auto=format&fit=crop&q=80&w=800",
      features: ["Sales analytics", "Expense tracking", "Profit/Loss reports", "Balance sheets"]
    },
    {
      title: "Secure Cloud Storage",
      desc: "Your data is your business's most valuable asset. We encrypt every byte and store it in secure cloud servers with automated daily backups. Access your information anytime, anywhere.",
      icon: <Cloud size={40} className="text-primary" />,
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
      features: ["256-bit encryption", "99.9% uptime", "Auto-sync across devices", "Recovery support"],
      reverse: true
    }
  ];

  return (
    <div className="bg-transparent">
      {/* Page Header */}
      <section className="bg-slate-50/30 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full translate-x-1/2 -z-10" />
        <div className="section-container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl lg:text-6xl mb-6">Built for Modern <br />Indian Businesses</h1>
            <p className="text-xl text-muted leading-relaxed">
              Powerful tools to manage every aspect of your business from billing to reporting. 
              Simple enough for small shops, powerful enough for wholesalers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Details */}
      <section className="py-24 bg-white/50 border-y border-white/20">
        <div className="section-container space-y-32">
          {sections.map((section, idx) => (
            <div key={idx} className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${section.reverse ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: section.reverse ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={section.reverse ? 'lg:order-2' : ''}
              >
                <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-2xl mb-8">
                  {section.icon}
                </div>
                <h2 className="text-3xl lg:text-4xl mb-6">{section.title}</h2>
                <p className="text-lg text-muted leading-relaxed mb-8">{section.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {section.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <Zap size={18} className="text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`relative ${section.reverse ? 'lg:order-1' : ''}`}
              >
                <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-3 scale-105" />
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="rounded-3xl shadow-2xl relative z-10 w-full h-[450px] object-cover"
                  loading="lazy"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Quick Features Grid */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">And Much More...</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Multi-user Access", icon: <Users2 size={24} />, desc: "Collaborate effortlessly with your team members." },
              { title: "Smartphone App", icon: <Smartphone size={24} />, desc: "Manage billing and view reports on the go." },
              { title: "Secure & Reliable", icon: <Shield size={24} />, desc: "Industry standard security to keep data safe." },
              { title: "Priority Support", icon: <CheckCircle2 size={24} className="text-primary" />, desc: "24/7 dedicated customer assistance." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-all">
                <div className="text-primary mb-4">{item.icon}</div>
                <h4 className="text-xl mb-2">{item.title}</h4>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const CheckCircle2 = ({ className, size }: { className?: string; size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export default Features;
