import { Link } from 'react-router-dom';
import { Tv, Star, Zap, CheckCircle, Globe, Shield, MessageSquare, BrainCircuit, Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans text-slate-800 bg-white selection:bg-orange-100 selection:text-orange-600">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-[#003359]/95 backdrop-blur-md text-white py-4 shadow-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 font-bold text-2xl group cursor-pointer">
            <div className="bg-white p-1.5 rounded-xl w-10 h-10 flex items-center justify-center shadow-glow transition-transform group-hover:scale-110">
                <img src="/logo.png" className="w-full h-full object-contain" alt="StarTimes Logo" />
            </div>
            <span className="tracking-tight">StarTimes<span className="text-[#F37321]">Rwanda</span></span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 font-semibold text-[13px] uppercase tracking-wider">
            <a href="#features" className="hover:text-orange-400 transition-colors">Features</a>
            <a href="#ai-tech" className="hover:text-orange-400 transition-colors">AI Insights</a>
            <a href="#pricing" className="hover:text-orange-400 transition-colors">Packages</a>
            <a href="#support" className="hover:text-orange-400 transition-colors">Support</a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/login" className="text-sm font-bold hover:text-orange-400 transition-all uppercase tracking-widest">Sign In</Link>
            <Link to="/login" className="bg-[#F37321] hover:bg-orange-600 text-white px-8 py-3 rounded-full text-sm font-black transition-all shadow-lg hover:shadow-orange-500/40 transform hover:-translate-y-0.5 uppercase tracking-tighter">
              Subscribe Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
            <div className="md:hidden bg-[#003359] border-t border-white/10 p-6 space-y-4 flex flex-col animate-in slide-in-from-top-4">
                <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
                <a href="#ai-tech" onClick={() => setIsMenuOpen(false)}>AI Tech</a>
                <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Packages</a>
                <a href="#support" onClick={() => setIsMenuOpen(false)}>Support</a>
                <Link to="/login" className="bg-[#F37321] py-3 text-center rounded-xl font-bold">Sign In</Link>
            </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-56 lg:pb-40 bg-[#003359] overflow-hidden text-white">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#F37321] rounded-full blur-[150px] opacity-10"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 rounded-full text-xs font-black uppercase tracking-[0.2em] text-orange-400 border border-white/10 backdrop-blur-sm shadow-inner">
              <Star size={14} fill="currentColor" /> Premium Digital Experience
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter">
              AI-Powered <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37321] via-orange-400 to-yellow-300">CRM Intelligence.</span>
            </h1>
            <p className="text-lg text-blue-100/80 max-w-xl leading-relaxed font-medium">
              The official AI-Driven Customer Relationship Management system for StarTimes Rwanda. Automating recommendations, feedback analysis, and predictive reporting for a smarter digital life.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Link to="/login" className="group px-10 py-5 bg-[#F37321] hover:bg-orange-600 rounded-2xl font-black text-xl text-center transition-all shadow-2xl hover:shadow-orange-500/50 flex items-center justify-center gap-3">
                Start Watching <Zap size={22} className="group-hover:animate-bounce" />
              </Link>
              <button className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl font-bold text-xl text-center transition-all backdrop-blur-md">
                Explore Channels
              </button>
            </div>
            <div className="pt-10 grid grid-cols-3 gap-4 border-t border-white/10">
                <div><p className="text-2xl font-bold text-white">140+</p><p className="text-blue-300 text-xs uppercase font-bold tracking-widest">Channels</p></div>
                <div><p className="text-2xl font-bold text-white">4K</p><p className="text-blue-300 text-xs uppercase font-bold tracking-widest">Quality</p></div>
                <div><p className="text-2xl font-bold text-white">24/7</p><p className="text-blue-300 text-xs uppercase font-bold tracking-widest">Support</p></div>
            </div>
          </div>
          
          <div className="relative group">
             <div className="relative z-10 bg-white/5 p-3 rounded-[40px] border border-white/10 backdrop-blur-xl shadow-2xl transition-all duration-1000 group-hover:rotate-0 rotate-2">
                <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="App Preview" className="rounded-[32px] shadow-2xl" />
                
                {/* Float Card 1 */}
                <div className="absolute top-10 -right-12 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl flex items-center gap-3 text-slate-900 border border-white animate-float">
                    <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Zap size={20} /></div>
                    <div><p className="text-[10px] font-black uppercase text-slate-400">AI Pick</p><p className="text-sm font-black">Personalized</p></div>
                </div>

                {/* Float Card 2 */}
                <div className="absolute -bottom-8 -left-8 bg-white p-5 rounded-3xl shadow-2xl flex items-center gap-4 border border-slate-100">
                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><Tv size={24} /></div>
                    <div>
                        <p className="text-[10px] font-black uppercase text-slate-400">Live Streaming</p>
                        <p className="text-lg font-black text-slate-800 tracking-tight">World Cup 2026</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-[#F37321] font-black tracking-[0.3em] uppercase text-xs mb-4">Core Experience</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight">Designed for the Next Generation</h3>
            <p className="text-lg text-slate-500 mt-6 leading-relaxed">We don't just provide TV. We provide a smart ecosystem that evolves with your tastes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard 
                icon={<BrainCircuit size={32} />} 
                title="Predictive AI" 
                desc="Our TensorFlow-powered engine predicts what you want to watch before you even know it." 
            />
            <FeatureCard 
                icon={<Tv size={32} />} 
                title="Seamless Sync" 
                desc="Subscribe via mobile, agent or app. Your digital life is perfectly synchronized across all devices." 
            />
            <FeatureCard 
                icon={<MessageSquare size={32} />} 
                title="Smart Support" 
                desc="Instant help powered by AI sentiment analysis. We prioritize what matters most to you." 
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-20">
            <h2 className="text-[#F37321] font-black tracking-[0.3em] uppercase text-xs mb-4">Pricing Plans</h2>
            <h3 className="text-5xl font-black text-slate-900 tracking-tight">Simple. Fair. Local.</h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 max-w-6xl mx-auto items-center">
            <PricingCard name="Basic" price="5,000" features={['30+ HD Channels', 'Local News & Radio', 'Standard Sports', '1 Device Access']} />
            <PricingCard name="Smart" price="10,000" features={['60+ Premium Channels', 'All Live Sports (Bundesliga)', 'Kids & Education', '2 Device Sync', 'AI Recommendations']} featured={true} />
            <PricingCard name="Super" price="25,000" features={['140+ Ultra HD Channels', 'Full Premier League Access', 'Latest Blockbuster Movies', 'Unlimited Device Sync', 'Priority VIP Support']} />
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section id="support" className="py-20 px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#003359] to-[#0068B3] rounded-[40px] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="relative z-10 space-y-8">
                  <h3 className="text-4xl lg:text-6xl font-black text-white tracking-tighter">Need Assistance?</h3>
                  <p className="text-blue-100 text-lg max-w-2xl mx-auto">Our dedicated support team and AI assistants are available 24/7 to ensure your digital life never stops.</p>
                  <Link to="/login" className="inline-flex items-center gap-3 bg-white text-[#003359] px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#F37321] hover:text-white transition-all shadow-xl">
                      Contact Support <ChevronRight size={24} />
                  </Link>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001529] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16">
            <div className="col-span-2 md:col-span-1">
                <div className="flex items-center gap-3 font-bold text-2xl mb-8">
                    <div className="bg-white p-1 rounded-lg w-8 h-8 flex items-center justify-center"><img src="/logo.png" className="w-full" /></div>
                    <span>StarTimes</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    Pioneering the digital switchover in Africa. Bridging the digital divide one household at a time.
                </p>
                <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer"><Globe size={18}/></div>
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer"><Shield size={18}/></div>
                </div>
            </div>
            <div>
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Explore</h4>
                <ul className="space-y-4 text-slate-300 text-sm font-medium">
                    <li><a href="#" className="hover:text-orange-400 transition-colors">Digital TV</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">Smart Home</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">E-Shopping</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">StarTimes ON</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Company</h4>
                <ul className="space-y-4 text-slate-300 text-sm font-medium">
                    <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">Investor Relations</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-orange-400 transition-colors">Press Office</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Connect</h4>
                <ul className="space-y-4 text-slate-300 text-sm font-medium">
                    <li className="flex items-center gap-3">Kigali, Rwanda</li>
                    <li className="flex items-center gap-3">+250 788 000 000</li>
                    <li className="flex items-center gap-3 text-orange-400 font-bold underline">support@startimes.rw</li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-[10px] uppercase font-black tracking-widest">
            © 2025 StarTimes Media (Rwanda) Co., Ltd. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({icon, title, desc}: any) {
    return (
        <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-3 transition-all duration-500 group">
            <div className="w-20 h-20 bg-slate-50 text-[#003359] rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#F37321] group-hover:text-white transition-all duration-500 group-hover:rotate-6 group-hover:shadow-xl shadow-[#F37321]/20">
                {icon}
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{title}</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
        </div>
    )
}

function PricingCard({name, price, features, featured}: any) {
    return (
        <div className={`p-10 rounded-[45px] flex flex-col relative transition-all duration-500 hover:shadow-2xl ${featured ? 'bg-[#003359] text-white shadow-2xl scale-110 z-10 border-4 border-orange-500/50' : 'bg-white text-slate-800 shadow-xl border border-slate-100'}`}>
            {featured && <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F37321] text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-2xl">Premium Pick</span>}
            <h3 className="text-2xl font-black mb-2 tracking-tight uppercase">{name}</h3>
            <div className="mb-8">
                <span className="text-5xl font-black tracking-tighter">{price}</span>
                <span className={`text-sm font-black uppercase tracking-widest ml-2 ${featured ? 'text-orange-400' : 'text-slate-400'}`}>RWF/mo</span>
            </div>
            <ul className="space-y-5 mb-10 flex-1">
                {features.map((f: string, i: number) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold opacity-90">
                        <CheckCircle size={20} className={featured ? 'text-orange-400' : 'text-orange-500'} />
                        {f}
                    </li>
                ))}
            </ul>
            <Link to="/login" className={`w-full py-5 rounded-2xl font-black text-lg text-center transition-all transform active:scale-95 ${featured ? 'bg-[#F37321] hover:bg-orange-600 text-white shadow-xl shadow-orange-500/20' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'}`}>
                Choose {name}
            </Link>
        </div>
    )
}