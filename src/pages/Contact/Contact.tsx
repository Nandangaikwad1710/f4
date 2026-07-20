import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send,
  Globe,
  Share2,
  Camera,
  Layers
} from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-transparent py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-4xl lg:text-6xl mb-6">Get in Touch</h1>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Our team is here to help you simplify your business billing and grow effortlessly.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-500 text-sm uppercase tracking-wider mb-1">Email</p>
                    <p className="text-lg font-medium">
                      <a href="mailto:gaikwad.ankush@gmail.com" className="hover:text-primary transition-colors">gaikwad.ankush@gmail.com</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-500 text-sm uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-lg font-medium">
                      <a href="tel:+919766545470" className="hover:text-primary transition-colors">+91 97665 45470</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-500 text-sm uppercase tracking-wider mb-1">Office</p>
                    <p className="text-lg font-medium leading-relaxed">
                      Tech Hub, Sector 5, Ahmedabad,<br />Gujarat, India - 380001
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-slate-100">
                <h4 className="font-bold mb-6">Follow Us</h4>
                <div className="flex gap-4">
                  {[Globe, Share2, Camera, Layers].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/919766545470" 
              target="_blank" 
              rel="noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white p-8 rounded-3xl shadow-xl flex items-center justify-between transition-all group"
            >
              <div>
                <h3 className="text-2xl font-bold mb-1">WhatsApp Us</h3>
                <p className="text-emerald-100">Quick support in seconds</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-sm border border-slate-200">
              <h3 className="text-3xl font-bold mb-8">Send us a Message</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">Full Name</label>
                  <input type="text" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">Email Address</label>
                  <input type="email" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-600">Subject</label>
                  <input type="text" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="How can we help?" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-600">Message</label>
                  <textarea rows={5} className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Tell us more about your needs..." />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3">
                    Send Message <Send size={20} />
                  </button>
                </div>
              </form>
            </div>
            
            {/* Map Placeholder */}
            <div className="mt-12 h-[300px] bg-slate-200 rounded-3xl overflow-hidden relative border-4 border-white shadow-xl">
               <iframe 
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117506.31175788544!2d72.50742512140889!3d23.02024347714853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fccd70d68f0446!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1711915000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
