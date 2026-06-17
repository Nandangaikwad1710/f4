import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  Download, 
  FileText, 
  Apple, 
  Monitor, 
  ChevronDown, 
  Info, 
  Check, 
  Copy,
  Terminal,
  RefreshCw
} from "lucide-react";

interface TransactionState {
  planName?: string;
  price?: string;
  totalPaid?: string;
  email?: string;
  invoiceNumber?: string;
  paymentDate?: string;
}

type OS = "macOS" | "Windows" | "Linux" | "Mobile" | "Unknown";

interface DownloadOption {
  os: OS;
  label: string;
  fileName: string;
  fileSize: string;
  icon: React.ReactNode;
  instructions: string[];
}

const Success = () => {
  const location = useLocation();
  const state = location.state as TransactionState;

  // Fallback transaction details
  const planName = state?.planName || "Pro";
  const totalPaid = state?.totalPaid || "1,769";
  const email = state?.email || "customer@example.com";
  const invoiceNumber = state?.invoiceNumber || "INV-" + Math.floor(100000 + Math.random() * 900000);
  const paymentDate = state?.paymentDate || new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const licenseKey = "FF-" + Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + 
                     Math.random().toString(36).substring(2, 6).toUpperCase() + "-" + 
                     Math.random().toString(36).substring(2, 6).toUpperCase();

  // OS detection state
  const [detectedOS, setDetectedOS] = useState<OS>("Unknown");
  const [selectedOS, setSelectedOS] = useState<OS>("Unknown");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Download states
  const [downloadProgress, setDownloadProgress] = useState(-1); // -1 means not started
  const [copied, setCopied] = useState(false);

  // Detect client OS
  useEffect(() => {
    const detect = (): OS => {
      // 1. Try modern User-Agent Client Hints API
      const userAgentData = (navigator as any).userAgentData;
      if (userAgentData?.platform) {
        const platform = userAgentData.platform.toLowerCase();
        if (platform.includes("mac")) return "macOS";
        if (platform.includes("win")) return "Windows";
        if (platform.includes("linux")) return "Linux";
        if (platform.includes("android") || platform.includes("ios")) return "Mobile";
      }

      // 2. Fallback to standard User-Agent string parsing
      const ua = navigator.userAgent.toLowerCase();
      if (ua.includes("macintosh") || ua.includes("mac os")) return "macOS";
      if (ua.includes("windows") || ua.includes("win32") || ua.includes("win64")) return "Windows";
      if (ua.includes("linux") && !ua.includes("android")) return "Linux";
      if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("android")) return "Mobile";

      return "Unknown";
    };

    const os = detect();
    setDetectedOS(os);
    // If mobile or unknown, default selector to Windows
    setSelectedOS(os === "Mobile" || os === "Unknown" ? "Windows" : os);
  }, []);

  const downloadOptions: Record<Exclude<OS, "Mobile" | "Unknown">, DownloadOption> = {
    macOS: {
      os: "macOS",
      label: "macOS (Apple Silicon & Intel)",
      fileName: "flyfour-billing-setup.dmg",
      fileSize: "78.4 MB",
      icon: <Apple size={24} />,
      instructions: [
        "Double-click the downloaded .dmg file to open it.",
        "Drag the Flyfour Infotech icon into your Applications folder.",
        "Launch Flyfour from your Applications folder or Launchpad.",
        "Paste your license key to activate the premium version.",
      ],
    },
    Windows: {
      os: "Windows",
      label: "Windows 10/11 (64-bit)",
      fileName: "flyfour-billing-setup.exe",
      fileSize: "64.2 MB",
      icon: <Monitor size={24} />,
      instructions: [
        "Double-click the downloaded .exe installer file.",
        "If Windows SmartScreen warns you, click 'More Info' and then 'Run Anyway'.",
        "Follow the setup wizard instructions to install the app.",
        "Open Flyfour and activate using your license key on the first start.",
      ],
    },
    Linux: {
      os: "Linux",
      label: "Linux AppImage (Universal)",
      fileName: "flyfour-billing.AppImage",
      fileSize: "82.1 MB",
      icon: <Terminal size={24} />,
      instructions: [
        "Right-click the downloaded .AppImage file and select 'Properties'.",
        "Navigate to the 'Permissions' tab and check 'Allow executing file as program'.",
        "Or run in terminal: chmod +x flyfour-billing.AppImage",
        "Double-click the file to open the software, and input your license key.",
      ],
    },
  };

  const currentDownload = downloadOptions[selectedOS as Exclude<OS, "Mobile" | "Unknown">] || downloadOptions.Windows;

  const handleDownload = () => {
    if (downloadProgress >= 0) return; // Already downloading/downloaded
    
    setDownloadProgress(0);

    // Simulated download speed
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Trigger actual mock file download in browser
          const mockFileContent = `Flyfour Infotech Billing Software Installer Mock\n\nLicense Key: ${licenseKey}\nPlan: ${planName}\nInvoice: ${invoiceNumber}\nDate: ${paymentDate}\n\nThank you for choosing Flyfour Infotech!`;
          const blob = new Blob([mockFileContent], { type: "text/plain" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = currentDownload.fileName + ".txt"; // Save as .txt so users can inspect it
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          return 100;
        }
        // Increment progress by a random amount
        return prev + Math.floor(8 + Math.random() * 12);
      });
    }, 200);
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(licenseKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 print:bg-white print:py-0">
      <div className="max-w-4xl mx-auto px-4">
        {/* Celebration Header */}
        <div className="text-center mb-12 print:hidden">
          <motion.div 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/20"
          >
            <CheckCircle2 size={48} className="stroke-[2]" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-extrabold uppercase tracking-wide">
              Payment Completed
            </span>
            <h1 className="text-4xl lg:text-5xl font-black mt-4 mb-3">You're All Set!</h1>
            <p className="text-lg text-muted max-w-lg mx-auto">
              Your subscription is active. Get ready to transform your invoicing experience.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left: Download software section */}
          <div className="md:col-span-7 print:hidden">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden"
            >
              {/* Highlight Tag */}
              {detectedOS !== "Mobile" && detectedOS !== "Unknown" && (
                <div className="absolute top-0 right-0 py-1 px-4 bg-primary/10 text-primary text-[10px] font-bold rounded-bl-xl uppercase tracking-wider">
                  OS Detected: {detectedOS}
                </div>
              )}

              <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
                Download Desktop Application
              </h2>

              {/* Download Option Panel */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-primary">
                      {currentDownload.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-base">{currentDownload.label}</h3>
                      <p className="text-xs text-muted">File size: {currentDownload.fileSize}</p>
                    </div>
                  </div>

                  {/* Dropdown Toggle */}
                  <div className="relative">
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="p-2 hover:bg-slate-200/50 rounded-lg transition-colors flex items-center gap-1.5 font-bold text-xs text-slate-600"
                    >
                      <span>Change OS</span>
                      <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden"
                        >
                          {(["macOS", "Windows", "Linux"] as OS[]).map((osName) => (
                            <button
                              key={osName}
                              onClick={() => {
                                setSelectedOS(osName);
                                setIsDropdownOpen(false);
                                setDownloadProgress(-1); // Reset download state when OS changes
                              }}
                              className={`w-full py-3 px-4 text-left font-semibold text-xs flex items-center gap-2.5 transition-colors ${
                                selectedOS === osName 
                                  ? "bg-primary/5 text-primary" 
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              {osName === "macOS" && <Apple size={14} />}
                              {osName === "Windows" && <Monitor size={14} />}
                              {osName === "Linux" && <Terminal size={14} />}
                              <span>{osName} version</span>
                              {detectedOS === osName && (
                                <span className="ml-auto text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-black">DETECTED</span>
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Download Button / Progress Bar */}
                {downloadProgress === -1 ? (
                  <button
                    onClick={handleDownload}
                    className="btn-primary w-full py-4 text-sm font-bold flex items-center justify-center gap-2 group"
                  >
                    <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                    <span>Download Installer ({currentDownload.fileName})</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-primary flex items-center gap-2">
                        {downloadProgress < 100 ? (
                          <>
                            <RefreshCw size={14} className="animate-spin" />
                            Downloading installer...
                          </>
                        ) : (
                          <>
                            <Check size={14} className="text-emerald-500 font-extrabold" />
                            Download Complete!
                          </>
                        )}
                      </span>
                      <span className="text-slate-600">{downloadProgress}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-200" 
                        style={{ width: `${downloadProgress}%` }}
                      />
                    </div>
                    {downloadProgress === 100 && (
                      <p className="text-[11px] text-muted leading-relaxed mt-1 flex items-start gap-1">
                        <Info size={12} className="flex-shrink-0 mt-0.5" />
                        A dummy setup file has been triggered in your browser's download manager for demonstration.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* License Activation Block */}
              <div className="border border-slate-100 bg-slate-50/50 rounded-2xl p-6 mb-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">License Key</h3>
                <div className="flex items-center gap-3">
                  <div className="font-mono bg-white border border-slate-200 py-3.5 px-4 rounded-xl font-bold text-slate-800 text-lg flex-grow tracking-wider select-all">
                    {licenseKey}
                  </div>
                  <button
                    onClick={handleCopyKey}
                    className={`p-3.5 rounded-xl border font-bold text-sm transition-all flex items-center justify-center min-w-[100px] ${
                      copied 
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                        : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    <span className="ml-1.5">{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-xs text-muted mt-2">
                  Keep this key safe. You will need to enter this key when opening the desktop application for the first time.
                </p>
              </div>

              {/* Installation Guide */}
              <div>
                <h3 className="font-extrabold text-slate-800 text-sm mb-4">How to Install on {selectedOS}</h3>
                <ol className="space-y-3">
                  {currentDownload.instructions.map((step, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-slate-600">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex-shrink-0 flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>

          {/* Right: Payment receipt details */}
          <div className="md:col-span-5 print:col-span-12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 print:shadow-none print:border-none print:p-0"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-slate-800">Receipt</h3>
                <button
                  onClick={handlePrint}
                  className="text-xs text-primary font-bold hover:underline print:hidden flex items-center gap-1"
                >
                  <FileText size={14} /> Print Receipt
                </button>
              </div>

              {/* Receipt metadata */}
              <div className="space-y-4 text-sm border-b border-slate-100 pb-6 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-500">Invoice Number</span>
                  <span className="font-mono font-bold text-slate-800">{invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Date</span>
                  <span className="font-bold text-slate-800">{paymentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-bold text-slate-800">Online Simulator</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email Address</span>
                  <span className="font-bold text-slate-800">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Subscription Status</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">Active</span>
                </div>
              </div>

              {/* Receipt line items */}
              <div className="space-y-3 text-sm mb-6">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Details</h4>
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Flyfour {planName} (Monthly Subscription)</span>
                  <span>₹{totalPaid}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Subtotal</span>
                  <span>₹{(parseInt(totalPaid.replace(/,/g, ""), 10) / 1.18).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>GST (18%)</span>
                  <span>₹{(parseInt(totalPaid.replace(/,/g, ""), 10) - (parseInt(totalPaid.replace(/,/g, ""), 10) / 1.18)).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-slate-100 pt-4 flex justify-between font-black text-lg text-slate-800 mb-6">
                <span>Amount Paid</span>
                <span>₹{totalPaid}</span>
              </div>

              <div className="text-center text-xs text-muted print:hidden">
                Need help with your subscription? <br />
                <Link to="/contact" className="text-primary font-bold hover:underline">Contact Support</Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Back Link */}
        <div className="text-center mt-12 print:hidden">
          <Link to="/" className="btn-secondary py-3 px-8 text-sm inline-block">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
