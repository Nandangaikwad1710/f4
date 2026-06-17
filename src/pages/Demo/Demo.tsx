import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, ArrowRight, Star } from "lucide-react";
import { useState } from "react";

const Demo = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this to Firebase/Node.js
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full bg-white p-12 rounded-3xl shadow-2xl text-center border-2 border-primary/20"
        >
          <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/30">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-bold mb-4">Request Received!</h1>
          <p className="text-xl text-muted mb-10 leading-relaxed">
            Thank you for your interest in Flyfour Infotech. Our business expert will contact you within the next 2 hours to schedule your free demo.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="btn-primary w-full py-4 text-lg"
          >
            Back to Website
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen">
      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start lg:pt-12">
        {/* Left Side: Social Proof & Features */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
              <Star size={14} fill="currentColor" /> Ranked #1 GST Billing Software 2024
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Scale Your Business with <span className="text-primary italic">Flyfour</span>
            </h1>
            <p className="text-xl text-muted max-w-xl">
              Join 10,000+ businesses across India who have simplified their billing and inventory management.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { icon: <Zap size={20} />, title: "Instant Setup", desc: "No installation required. Start billing in under 5 minutes." },
              { icon: <ShieldCheck size={20} />, title: "Fully Secure", desc: "Your data is encrypted and backed up daily on the cloud." },
              { icon: <CheckCircle2 size={20} />, title: "GST Ready", desc: "Always up-to-date with the latest GST rules in India." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-muted text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-200">
             <div className="flex gap-1 text-orange-400 mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-lg italic font-medium leading-relaxed">
                "Flyfour has been a game-changer for our wholesale business. The reporting and GST compliance are unparalleled."
              </p>
              <p className="mt-4 font-bold">— Rajesh Gupta, Gupta Wholesalers</p>
          </div>
        </div>

        {/* Right Side: Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 lg:p-12 rounded-3xl shadow-2xl border border-primary/10 relative"
        >
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white shadow-xl rotate-12 font-bold hidden lg:flex text-xs">
             Demo
          </div>
          
          <h2 className="text-3xl font-bold mb-2">Request Free Demo</h2>
          <p className="text-muted mb-10">Sign up today and get 14 days of Pro features for free.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600">Full Name *</label>
                <input required type="text" className="input-field" placeholder="E.g. John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600">Phone Number *</label>
                <input required type="tel" className="input-field" placeholder="+91 00000 00000" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Business Name *</label>
              <input required type="text" className="input-field" placeholder="E.g. Flyfour Infotech" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Email Address</label>
              <input type="email" className="input-field" placeholder="E.g. john@business.com" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Business Type</label>
              <select className="input-field bg-white">
                <option>Retail Shop</option>
                <option>Wholesale</option>
                <option>Service Provider</option>
                <option>Manufacturing</option>
                <option>Other</option>
              </select>
            </div>
            
            <button 
              type="submit" 
              className="btn-primary w-full py-5 text-xl mt-4 flex items-center justify-center gap-3 shadow-2xl shadow-primary/40"
            >
              Get Started for Free <ArrowRight size={24} />
            </button>
            <p className="text-center text-xs text-muted">
              By clicking "Get Started for Free", you agree to our Terms of Service and Privacy Policy. No credit card required.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Demo;
