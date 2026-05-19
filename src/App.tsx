import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, 
  ShieldCheck, 
  Smartphone, 
  Home, 
  Lock, 
  Cpu, 
  UserCheck, 
  Monitor, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Wifi, 
  ChevronDown,
  ChevronUp,
  Activity,
  Zap,
  Mic,
  Video
} from "lucide-react";
import { useState, useEffect } from "react";

const COMPANY_NAME = "DR Vision Smart Solutions";
const PHONE_NUMBER = "+968 71860220";
const WHATSAPP_LINK = "https://wa.me/96871860220";
const LOCATION_LINK = "https://www.google.com/maps/search/Barka,+Oman";

export default function App() {
  const [activeSection, setActiveSection] = useState(0);

  // Simple scroll tracker for pagination dots
  useEffect(() => {
    const handleScroll = (e: any) => {
      const scrollPos = e.target.scrollTop;
      const height = e.target.clientHeight;
      const section = Math.round(scrollPos / height);
      setActiveSection(section);
    };
    const scrollContainer = document.getElementById("scroll-container");
    scrollContainer?.addEventListener("scroll", handleScroll);
    return () => scrollContainer?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="scroll-container" className="snap-scroll relative bg-bento-bg text-white overflow-x-hidden font-sans">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-0">
        <div className="absolute top-10 right-10 w-64 h-64 border-[1px] border-tech-blue/20 rounded-full rotate-45" />
        <div className="absolute bottom-40 left-10 w-80 h-80 border-[1px] border-tech-blue/10 rounded-full -rotate-12" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tech-blue/5 blur-[120px] rounded-full" />
      </div>

      {/* Pagination Dots */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {[0, 1, 2, 3].map((i) => (
          <motion.div 
            key={i} 
            initial={false}
            animate={{
              height: activeSection === i ? 24 : 6,
              opacity: activeSection === i ? 1 : 0.4,
              backgroundColor: activeSection === i ? "#3b82f6" : "#475569" // tech-blue vs slate-600
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-1.5 rounded-full cursor-pointer"
            onClick={() => {
              const el = document.getElementById("scroll-container");
              if (el) {
                el.scrollTo({
                  top: i * el.clientHeight,
                  behavior: "smooth"
                });
              }
            }}
          />
        ))}
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {activeSection > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              const el = document.getElementById("scroll-container");
              if (el) {
                el.scrollTo({
                  top: 0,
                  behavior: "smooth"
                });
              }
            }}
            className="fixed bottom-6 right-6 z-50 p-3 bg-tech-blue/90 text-white rounded-full shadow-lg shadow-tech-blue/30 backdrop-blur-sm border border-white/10"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* PAGE 1: FRONT COVER */}
      <section className="snap-section relative flex flex-col items-center justify-center px-6 py-12 text-center overflow-hidden bg-gradient-to-b from-[#0a0a10] to-[#001f3f]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1xKCeB0tBH8QrNLkhwXsWaLla280xJMLs" 
            alt="Smart Home" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a10] via-transparent to-[#001f3f]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-sm"
        >
          {/* Logo Section */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-48 h-48 relative mb-5 transition-transform hover:scale-105 duration-300">
               <img 
                 src="https://lh3.googleusercontent.com/d/1J0tuK0L-IALhbia2B-Q7xxQLNqr7i7Cu" 
                 alt="DR Vision Logo" 
                 className="w-full h-full object-contain"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="relative group text-center">
               <span className="font-display font-bold text-3xl tracking-tighter text-white">
                DR <span className="text-tech-blue">VISION</span>
              </span>
              <p className="text-[9px] tracking-[0.4em] text-slate-500 uppercase mt-1 font-bold">Smart Solutions</p>
            </div>
          </div>
          
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl mb-6 text-white leading-tight tracking-tight px-2">
            Smart Technology Solutions for a <span className="text-tech-blue">Safer & Smarter</span> Tomorrow!
          </h1>
          
          <div className="inline-block p-[1px] rounded-2xl bg-gradient-to-r from-tech-blue/40 via-tech-blue/10 to-transparent mb-12">
            <div className="bg-slate-900/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-slate-800/50">
              <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
                Your Trusted Partner in Oman for <br className="hidden sm:block" /> Security & IT Solutions.
              </p>
            </div>
          </div>

          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center text-slate-600"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* PAGE 2: CORE SERVICES - PART 1 (CCTV) */}
      <section className="snap-section min-h-screen bg-[#0f111a] flex flex-col px-4 py-8 sm:px-6 overflow-y-auto border-t border-slate-800">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-md mx-auto w-full pt-6 pb-20"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-tech-blue w-5 h-1 rounded-full" />
            <span className="text-tech-blue font-bold uppercase tracking-[0.2em] text-[9px]">Security Intelligence</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white">Security Systems</h2>

          <div className="space-y-4">
            <CCTVCard 
              index={1}
              icon={<ShieldCheck className="w-5 h-5 text-blue-400" />}
              title="HD IR Cameras"
              features={[
                "Budget-friendly security for homes & shops.",
                "Sharp Black & White imaging at night.",
                "Weatherproof design for Oman's climate."
              ]}
              tag="01 BASIC"
              isHighlight={false}
              imageUrl="https://lh3.googleusercontent.com/d/1hDuKZXzljWcNQj3Qg-kAW-00OZdVZSfM"
            />

            <CCTVCard 
              index={2}
              icon={<Zap className="w-5 h-5 text-blue-300" />}
              title="HD ColorVu (24/7 Color)"
              features={[
                "Full-color videos even in pitch darkness.",
                "Recognize clothing & vehicle colors at night.",
                "Eco-friendly LED light guide & deterrent."
              ]}
              tag="02 PREMIUM"
              isHighlight={true}
              imageUrl="https://lh3.googleusercontent.com/d/1sa3R7E2ODHgKYuEXl23nqz75x6bx2OUe"
            />

            <CCTVCard 
              index={3}
              icon={<Wifi className="w-5 h-5 text-blue-400" />}
              title="IP Network (4K UHD)"
              features={[
                "Ultra HD resolution with sharp digital zoom.",
                "PoE: Power & data via a single cable.",
                "Line crossing and intrusion alerts."
              ]}
              tag="03 ADVANCED"
              isHighlight={false}
              imageUrl="https://lh3.googleusercontent.com/d/120MdbOMblAaZm8NoPOeFv-jVer7GGQHx"
            />

            <CCTVCard 
              index={4}
              icon={<Activity className="w-5 h-5 text-blue-400" />}
              title="IP Smart Hybrid Light"
              features={[
                "Top-tier IP clarity + ColorVu technology.",
                "AI Human & Vehicle Detection alerts.",
                "Two-Way Audio: Talk via mobile app."
              ]}
              tag="04 SMART AI"
              isHighlight={false}
              imageUrl="https://lh3.googleusercontent.com/d/1ZlVyRCY4hxLmVqLIfH9xm8z0VZj1qw6B"
            />

            <CCTVCard 
              index={5}
              icon={<Monitor className="w-5 h-5 text-blue-400" />}
              title="Long-Range & PTZ"
              features={[
                "Powerful vision range (40m to 100m+).",
                "360° Control pan-tilt-zoom via phone.",
                "Ideal for farms, warehouses, and sites."
              ]}
              tag="05 ENTERPRISE"
              isHighlight={false}
              imageUrl="https://lh3.googleusercontent.com/d/13QnmDIwzcWVvkMk-28yweKNG2GqbSt0I"
            />
          </div>
        </motion.div>
      </section>

      {/* PAGE 3: CORE SERVICES - PART 2 */}
      <section className="snap-section bg-bento-bg flex flex-col px-4 py-8 sm:px-6 overflow-y-auto border-t border-slate-800">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-md mx-auto w-full pt-6 pb-20"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-tech-blue w-5 h-1 rounded-full" />
            <span className="text-tech-blue font-bold uppercase tracking-[0.2em] text-[9px]">Tech Ecosystem</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-white">Advanced Solutions</h2>

          <div className="grid grid-cols-1 gap-4 pb-20">
            <ServiceFeature 
              index={0}
              icon={<Home className="w-5 h-5 text-tech-blue" />}
              title="Smart Home Automation"
              desc="Lighting & appliance control via Alexa/Google Assistant integrations."
              imageUrl="https://lh3.googleusercontent.com/d/1CIT-5gUrz6XGDl3qyhobQBHljPRJ8WeS"
            />
            <ServiceFeature 
              index={1}
              icon={<Video className="w-5 h-5 text-tech-blue" />}
              title="Video Door Phones"
              desc="Secure remote talk & vision for your front door via mobile phone."
              imageUrl="https://lh3.googleusercontent.com/d/10csWOHHO3rPr7Ifz_evUuQLd6gVKj788"
            />
            <ServiceFeature 
              index={2}
              icon={<UserCheck className="w-5 h-5 text-tech-blue" />}
              title="Biometric Attendance"
              desc="Face & Fingerprint recognition systems for corporate security."
              imageUrl="https://lh3.googleusercontent.com/d/1IEFlFBh7RXXdQghIubEhmdgxlya2NQnf"
            />
            <ServiceFeature 
              index={3}
              icon={<Cpu className="w-5 h-5 text-tech-blue" />}
              title="IT & PC Services"
              desc="Custom PC building, hardware repair, and maintenance contracts."
              imageUrl="https://lh3.googleusercontent.com/d/1ve1i8vde0W32FrPRwsCqfv3PDuQyZ3px"
            />
          </div>
        </motion.div>
      </section>

      {/* PAGE 4: BACK COVER & CTA */}
      <section className="snap-section relative flex flex-col px-6 py-12 bg-gradient-to-t from-[#001f3f] to-[#0a0a10] border-t border-slate-800">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10 max-w-sm mx-auto w-full mt-auto mb-auto"
        >
          <h2 className="font-display text-3xl font-bold mb-6 text-white tracking-tight">Ready to Secure Your Space?</h2>
          
          <ul className="space-y-3 mb-8">
            {[
              "Expert Installation & Local Support",
              "High-Quality International Brands",
              "Reliable & Affordable across Oman"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                <div className="w-5 h-5 rounded-full bg-tech-blue/10 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-3 h-3 text-tech-blue" />
                </div>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className="bg-tech-blue/10 border border-tech-blue/30 p-5 rounded-2xl mb-10 backdrop-blur-sm">
            <h4 className="text-tech-blue font-bold text-[9px] uppercase tracking-[0.2em] mb-2">Exclusive Offer</h4>
            <p className="text-sm text-slate-300 leading-relaxed italic">
              "Every space is unique. Contact us for a <strong>Free Site Survey</strong> in Barka & Oman."
            </p>
          </div>

          <div className="space-y-4">
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-3 bg-tech-blue hover:bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-xl shadow-tech-blue/20"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe57] text-white py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-xl shadow-green-500/10"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          <div className="mt-12 text-center flex flex-col items-center">
            <img 
              src="https://lh3.googleusercontent.com/d/1J0tuK0L-IALhbia2B-Q7xxQLNqr7i7Cu" 
              alt="DR Vision Logo" 
              className="w-20 h-20 object-contain mb-4 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
             <a 
              href={LOCATION_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[10px] text-slate-500 hover:text-tech-blue transition-colors uppercase tracking-[0.2em] font-bold mb-4"
            >
              <MapPin className="w-3 h-3" />
              Barka, Sultanate of Oman
            </a>
            <div className="text-[10px] text-slate-600 uppercase tracking-widest leading-relaxed">
              © DR Vision Smart Solutions <br /> {PHONE_NUMBER}
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

function CCTVCard({ icon, title, features, index, tag, isHighlight, imageUrl }: { icon: any, title: string, features: string[], index: number, tag: string, isHighlight: boolean, imageUrl: string }) {
  const [imgError, setImgError] = useState(false);
  const showFallback = imgError || !imageUrl;

  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`rounded-2xl border transition-all overflow-hidden ${isHighlight ? "bg-blue-900/30 border-blue-500/30 shadow-lg shadow-blue-500/5" : "bg-[#1a1b26] border-slate-800"}`}
    >
      <div className="h-48 overflow-hidden relative bg-slate-900">
        {!showFallback ? (
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center">
            <div className="p-3 rounded-full bg-tech-blue/5 border border-tech-blue/10 animate-pulse">
              <Camera className="w-8 h-8 text-tech-blue/40" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26] to-transparent opacity-40 pointer-events-none" />
      </div>
      <div className="p-4 pt-2">
        <div className="flex justify-between items-start mb-2">
          <div className={`p-2 rounded-lg ${isHighlight ? "bg-blue-500/20" : "bg-slate-900"}`}>
            {icon}
          </div>
          <span className={`text-[8px] font-bold tracking-tight uppercase px-1.5 py-0.5 rounded ${isHighlight ? "bg-blue-500/20 text-blue-300" : "bg-slate-800 text-slate-500"}`}>{tag}</span>
        </div>
        <h3 className={`font-bold text-sm mb-2 ${isHighlight ? "text-white" : "text-slate-100"}`}>{title}</h3>
        <ul className="space-y-1.5">
          {features.map((f, i) => (
            <li key={i} className={`text-[10px] sm:text-[11px] leading-snug flex gap-2 ${isHighlight ? "text-slate-200" : "text-slate-400"}`}>
              <div className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${isHighlight ? "bg-blue-400" : "bg-slate-700"}`} />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function ServiceFeature({ icon, title, desc, index, imageUrl }: { icon: any, title: string, desc: string, index: number, imageUrl: string }) {
  const [imgError, setImgError] = useState(false);
  const showFallback = imgError || !imageUrl;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="rounded-2xl bg-[#1a1b26] border border-slate-800 hover:border-tech-blue/30 transition-all overflow-hidden group"
    >
      <div className="h-48 overflow-hidden relative bg-slate-900">
        {!showFallback ? (
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center">
             <div className="p-3 rounded-full bg-tech-blue/5 border border-tech-blue/10 animate-pulse">
              <Camera className="w-8 h-8 text-tech-blue/40" />
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26] to-transparent opacity-40 pointer-events-none" />
      </div>
      <div className="p-4 flex items-start gap-4">
        <div className="p-2.5 bg-slate-900 rounded-xl text-tech-blue border border-slate-800 flex-shrink-0">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-sm text-slate-100 mb-0.5">{title}</h3>
          <p className="text-slate-500 text-[10px] leading-relaxed">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

