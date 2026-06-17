import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  Lock, 
  ShieldCheck, 
  Check, 
  ArrowLeft, 
  AlertCircle, 
  Smartphone, 
  Building, 
  Loader2 
} from "lucide-react";

interface LocationState {
  planName?: string;
  price?: string;
}

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  // Default to Pro plan if accessed directly
  const planName = state?.planName || "Pro";
  const rawPrice = state?.price || "1,499";
  const basePrice = parseInt(rawPrice.replace(/,/g, ""), 10) || 1499;
  
  const gstRate = 0.18; // 18% GST
  const gstAmount = Math.round(basePrice * gstRate);
  const totalAmount = basePrice + gstAmount;

  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    businessName: "",
    gstin: "",
    address: "",
    city: "",
    zipCode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "netbanking">("card");
  
  // Card states
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  // UPI states
  const [upiId, setUpiId] = useState("");

  // Net Banking states
  const [selectedBank, setSelectedBank] = useState("");

  // Loading/simulation states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);

  const stepsText = [
    "Establishing secure connection...",
    "Verifying payment method...",
    "Processing transaction with bank...",
    "Confirming license creation...",
    "Payment successful! Redirecting...",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    
    // Auto-format card number
    if (name === "number") {
      value = value.replace(/\D/g, "").substring(0, 16);
      value = value.match(/.{1,4}/g)?.join(" ") || value;
    }
    
    // Auto-format expiry
    if (name === "expiry") {
      value = value.replace(/\D/g, "").substring(0, 4);
      if (value.length > 2) {
        value = `${value.substring(0, 2)}/${value.substring(2)}`;
      }
    }

    // Auto-format CVV
    if (name === "cvv") {
      value = value.replace(/\D/g, "").substring(0, 3);
    }

    setCardData({ ...cardData, [name]: value });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate custom payment inputs
    if (paymentMethod === "card") {
      if (cardData.number.replace(/\s/g, "").length !== 16 || cardData.expiry.length !== 5 || cardData.cvv.length !== 3) {
        alert("Please fill in valid Card Details.");
        return;
      }
    } else if (paymentMethod === "upi") {
      if (!upiId.includes("@")) {
        alert("Please enter a valid UPI ID (e.g. user@okhdfcbank).");
        return;
      }
    } else if (paymentMethod === "netbanking") {
      if (!selectedBank) {
        alert("Please select your Net Banking provider.");
        return;
      }
    }

    // Start payment simulation
    setIsProcessing(true);
    setProcessStep(0);

    const interval = setInterval(() => {
      setProcessStep((prev) => {
        if (prev >= stepsText.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            // Redirect to success page with transaction data
            navigate("/success", {
              state: {
                planName,
                price: rawPrice,
                totalPaid: totalAmount.toLocaleString("en-IN"),
                email: formData.email || "customer@example.com",
                invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
                paymentDate: new Date().toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }),
              },
            });
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 relative">
      {/* Background design elements */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Back Link */}
        <Link to="/pricing" className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors mb-8 font-semibold">
          <ArrowLeft size={16} /> Back to Plans
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Checkout Form */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
            >
              <h1 className="text-3xl font-extrabold mb-2">Secure Checkout</h1>
              <p className="text-muted mb-8">Enter your details to subscribe to Flyfour Infotech {planName} plan.</p>

              <form onSubmit={handleCheckoutSubmit} className="space-y-8">
                {/* Section 1: Customer Details */}
                <div>
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center font-bold">1</span>
                    Billing Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name *</label>
                      <input 
                        required 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address *</label>
                      <input 
                        required 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="john@example.com" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Business/Company Name *</label>
                      <input 
                        required 
                        type="text" 
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="E.g. Flyfour Wholesale Ltd" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                        GSTIN <span className="text-slate-400 font-normal lowercase">(Optional for Input Tax Credit)</span>
                      </label>
                      <input 
                        type="text" 
                        name="gstin"
                        value={formData.gstin}
                        onChange={handleInputChange}
                        maxLength={15}
                        className="input-field py-3.5 uppercase" 
                        placeholder="E.g. 27AAAAA1111A1Z1" 
                      />
                    </div>
                    <div className="md:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Billing Address *</label>
                      <input 
                        required 
                        type="text" 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="Street address, Business Park suite, etc." 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">City/State *</label>
                      <input 
                        required 
                        type="text" 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="Mumbai, Maharashtra" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">PIN/Zip Code *</label>
                      <input 
                        required 
                        type="text" 
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="input-field py-3.5" 
                        placeholder="400001" 
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* Section 2: Payment Details */}
                <div>
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center font-bold">2</span>
                    Payment Method
                  </h2>

                  {/* Payment Tabs */}
                  <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl mb-6">
                    {(["card", "upi", "netbanking"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-3 rounded-lg font-bold transition-all relative flex items-center justify-center gap-2 ${
                          paymentMethod === method 
                            ? "bg-white text-primary shadow-sm" 
                            : "text-muted hover:text-slate-800"
                        }`}
                      >
                        {method === "card" && <CreditCard size={18} />}
                        {method === "upi" && <Smartphone size={18} />}
                        {method === "netbanking" && <Building size={18} />}
                        <span className="capitalize text-sm">{method === "netbanking" ? "Net Banking" : method}</span>
                      </button>
                    ))}
                  </div>

                  {/* Payment Form Fields */}
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 min-h-[220px] flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      {paymentMethod === "card" && (
                        <motion.div
                          key="card"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">Cardholder Name</label>
                            <input 
                              required={paymentMethod === "card"}
                              type="text" 
                              name="name"
                              value={cardData.name}
                              onChange={handleCardChange}
                              className="input-field bg-white py-3" 
                              placeholder="Name on card" 
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">Card Number</label>
                            <div className="relative">
                              <input 
                                required={paymentMethod === "card"}
                                type="text" 
                                name="number"
                                value={cardData.number}
                                onChange={handleCardChange}
                                className="input-field bg-white py-3 pr-10" 
                                placeholder="0000 0000 0000 0000" 
                              />
                              <CreditCard size={20} className="absolute right-3.5 top-3.5 text-slate-400" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-500">Expiry Date</label>
                              <input 
                                required={paymentMethod === "card"}
                                type="text" 
                                name="expiry"
                                value={cardData.expiry}
                                onChange={handleCardChange}
                                placeholder="MM/YY"
                                className="input-field bg-white py-3 text-center" 
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">CVV</label>
                              <input 
                                required={paymentMethod === "card"}
                                type="password" 
                                name="cvv"
                                value={cardData.cvv}
                                onChange={handleCardChange}
                                placeholder="***"
                                className="input-field bg-white py-3 text-center" 
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === "upi" && (
                        <motion.div
                          key="upi"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-6 text-center"
                        >
                          <div className="space-y-2 text-left max-w-md mx-auto">
                            <label className="text-xs font-bold text-slate-500">UPI Address (VPA)</label>
                            <input 
                              required={paymentMethod === "upi"}
                              type="text" 
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                              className="input-field bg-white py-3" 
                              placeholder="E.g. shopowner@upi" 
                            />
                            <p className="text-xs text-muted">A payment request will be sent to your UPI app.</p>
                          </div>
                          <div className="border-t border-slate-200/50 pt-4 flex flex-col items-center">
                            <div className="p-3 bg-white rounded-xl shadow-inner mb-2 border border-slate-100">
                              {/* Simple Mock QR Code */}
                              <div className="w-28 h-28 bg-slate-900 rounded-lg flex items-center justify-center text-white text-[10px] font-bold p-2 relative overflow-hidden">
                                <div className="absolute inset-2 border-2 border-white/20 border-dashed animate-pulse" />
                                <div className="z-10 flex flex-col items-center gap-1">
                                  <span className="font-extrabold text-[12px]">SCAN & PAY</span>
                                  <span>₹{(totalAmount).toLocaleString("en-IN")}</span>
                                </div>
                              </div>
                            </div>
                            <p className="text-xs font-medium text-slate-600">Scan QR Code using any UPI App (GPay, PhonePe, Paytm)</p>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === "netbanking" && (
                        <motion.div
                          key="netbanking"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4 max-w-md mx-auto"
                        >
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500">Choose Popular Bank</label>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { name: "HDFC Bank", id: "hdfc" },
                                { name: "ICICI Bank", id: "icici" },
                                { name: "SBI", id: "sbi" },
                                { name: "Axis Bank", id: "axis" },
                              ].map((bank) => (
                                <button
                                  key={bank.id}
                                  type="button"
                                  onClick={() => setSelectedBank(bank.name)}
                                  className={`py-2 px-4 rounded-xl border text-sm font-semibold transition-all ${
                                    selectedBank === bank.name 
                                      ? "bg-primary/5 border-primary text-primary" 
                                      : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                                  }`}
                                >
                                  {bank.name}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500">Or Select Other Bank</label>
                            <select 
                              value={selectedBank}
                              onChange={(e) => setSelectedBank(e.target.value)}
                              className="input-field bg-white py-3 text-sm"
                            >
                              <option value="">-- Select Bank --</option>
                              <option value="Kotak Bank">Kotak Mahindra Bank</option>
                              <option value="PNB">Punjab National Bank</option>
                              <option value="Bank of Baroda">Bank of Baroda</option>
                              <option value="Canara Bank">Canara Bank</option>
                              <option value="Yes Bank">Yes Bank</option>
                            </select>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-3 relative overflow-hidden"
                >
                  <Lock size={20} />
                  <span>Pay & Subscribe ₹{totalAmount.toLocaleString("en-IN")}</span>
                </button>

                {/* Security badges */}
                <div className="flex justify-between items-center text-xs text-muted pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 font-medium">
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span>256-bit SSL Bank-grade Encryption</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <Check size={16} className="text-emerald-500" />
                    <span>Instant License Activation</span>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
            >
              <h3 className="text-xl font-bold mb-6 text-slate-800">Order Summary</h3>

              {/* Package info */}
              <div className="bg-primary/5 rounded-2xl p-5 mb-6 border border-primary/10">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-extrabold text-lg text-primary">{planName} Plan</span>
                  <span className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">Monthly</span>
                </div>
                <p className="text-sm text-slate-600 mb-4">Flyfour Desktop Billing Software License</p>
                <div className="text-2xl font-black text-slate-800">
                  ₹{rawPrice}<span className="text-xs text-muted font-bold">/month</span>
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Subtotal</span>
                  <span>₹{basePrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>GST (18%)</span>
                  <span>+₹{gstAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="border-t border-slate-100 pt-4 flex justify-between font-extrabold text-lg text-slate-800">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 flex gap-3 text-xs text-slate-500 border border-slate-100 leading-relaxed">
                <AlertCircle size={18} className="text-slate-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-600">Satisfaction Guaranteed:</span> If you aren't satisfied within 14 days, contact support for a hassle-free, full refund.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Payment Processing Loader Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-10 max-w-md w-full shadow-2xl text-center space-y-6"
            >
              <div className="relative w-20 h-20 mx-auto">
                <Loader2 size={80} className="text-primary animate-spin stroke-[1.5]" />
                <Lock size={24} className="absolute inset-0 m-auto text-primary" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Processing Subscription</h3>
              <p className="text-muted text-sm px-6">Do not refresh the page or click back. We are finalizing your billing information securely.</p>
              
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={processStep}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="font-bold text-primary flex items-center justify-center gap-2"
                  >
                    <span>{stepsText[processStep]}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Fake progress bar */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: `${((processStep + 1) / stepsText.length) * 100}%` }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="h-full bg-primary"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
