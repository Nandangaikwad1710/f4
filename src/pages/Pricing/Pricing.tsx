import { motion } from "framer-motion";
import { Check, Info, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "499",
      desc: "Perfect for small retail shops and individual service providers.",
      features: [
        "Up to 500 invoices/month",
        "GST billing & filing support",
        "Single user access",
        "Basic inventory tracking",
        "Email support",
        "Standard templates"
      ],
      cta: "Choose Basic",
      highlight: false
    },
    {
      name: "Pro",
      price: "1,499",
      desc: "For growing businesses needing advanced inventory & multi-user support.",
      features: [
        "Unlimited invoices",
        "Advanced inventory management",
        "Up to 5 team members",
        "Automated GST reports",
        "Priority WhatsApp support",
        "Custom branded templates",
        "Barcode scanning support"
      ],
      cta: "Choose Pro",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large wholesalers and multi-outlet businesses with complex needs.",
      features: [
        "Everything in Pro",
        "Multi-outlet management",
        "Unlimited users",
        "Custom API integration",
        "Dedicated account manager",
        "On-site training & support",
        "Custom feature development"
      ],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="bg-transparent py-24">
      <div className="section-container text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
            Simple & Transparent Pricing
          </div>
          <h1 className="text-4xl lg:text-6xl mb-6">Plans that Grow <br />With Your Business</h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Choose the perfect plan for your business needs. No hidden costs or setup fees.
          </p>
        </motion.div>
      </div>

      <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start pt-0">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-10 rounded-3xl relative overflow-hidden transition-shadow duration-300 ${plan.highlight ? 'bg-white shadow-2xl shadow-primary/20 scale-105 border-2 border-primary z-10' : 'bg-white/80 border border-slate-200 hover:shadow-xl hover:bg-white'}`}
          >
            {plan.highlight && (
              <div className="absolute top-0 right-0 py-2 px-8 bg-primary text-white text-sm font-bold rounded-bl-3xl">
                MOST POPULAR
              </div>
            )}
            
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <p className="text-muted mb-8 min-h-[50px]">{plan.desc}</p>
            
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-4xl lg:text-5xl font-extrabold text-foreground">
                {plan.price !== "Custom" ? `₹${plan.price}` : plan.price}
              </span>
              {plan.price !== "Custom" && <span className="text-muted font-medium">/month</span>}
            </div>

            <ul className="space-y-4 mb-10 border-t border-slate-200 pt-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex gap-4 items-start text-slate-600 font-medium">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            {plan.price !== "Custom" ? (
              <Link
                to="/checkout"
                state={{ planName: plan.name, price: plan.price }}
                className={`w-full py-4 rounded-xl font-bold text-center block transition-all ${plan.highlight ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
              >
                {plan.cta}
              </Link>
            ) : (
              <Link
                to="/demo"
                className={`w-full py-4 rounded-xl font-bold text-center block transition-all bg-slate-900 text-white hover:bg-slate-800`}
              >
                {plan.cta}
              </Link>
            )}
          </motion.div>
        ))}
      </div>

      {/* Feature Comparison Section */}
      <section className="section-container mt-24">
        <div className="bg-white/80 rounded-3xl p-12 lg:p-20 shadow-xl overflow-x-auto border border-white/20">
          <h2 className="text-3xl font-bold mb-12 text-center">Feature Comparison</h2>
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b-2 border-slate-100">
                <th className="py-6 text-xl">Core Capabilities</th>
                <th className="py-6 text-xl text-center text-primary">Basic</th>
                <th className="py-6 text-xl text-center text-primary">Pro</th>
                <th className="py-6 text-xl text-center text-primary">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: "GST Billing & Filing", b: true, p: true, e: true },
                { label: "Inventory Management", b: "Basic", p: "Advanced", e: "Custom" },
                { label: "Multi-device Access", b: true, p: true, e: true },
                { label: "Phone & WhatsApp Support", b: false, p: true, e: true },
                { label: "Custom Domain Invoices", b: false, p: true, e: true },
                { label: "Audit Logs", b: false, p: true, e: true }
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-6 font-medium text-slate-700 flex items-center gap-2 group cursor-pointer">
                    {row.label}
                    <Info size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
                  </td>
                  <td className="py-6 text-center">
                    {row.b === true ? <Check className="mx-auto text-emerald-500" /> : row.b === false ? "" : row.b}
                  </td>
                  <td className="py-6 text-center font-semibold text-primary">
                    {row.p === true ? <Check className="mx-auto text-emerald-500" /> : row.p === false ? "" : row.p}
                  </td>
                  <td className="py-6 text-center">
                    {row.e === true ? <Check className="mx-auto text-emerald-500" /> : row.e === false ? "" : row.e}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4 text-left">
            {[
              { q: "Is there a free trial?", a: "Yes, we offer a 14-day free trial on all plans. No credit card required." },
              { q: "Can I upgrade or downgrade later?", a: "Absolutely! You can change your plan at any time through your dashboard." }
            ].map((faq, idx) => (
              <details key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 group">
                <summary className="font-bold flex justify-between items-center cursor-pointer list-none">
                  {faq.q}
                  <HelpCircle size={20} className="text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-4 text-muted leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
