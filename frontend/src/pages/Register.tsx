import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../utils/api';
import { User, Mail, Lock, Phone, ChevronRight, ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phoneNumber: '', role: 'client' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/users', formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert('Registration failed. Email might already exist.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* Left Side - Brand Visual */}
      <div className="hidden md:flex md:w-1/2 bg-[#003359] relative p-16 flex-col justify-between text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-transparent"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F37321] rounded-full blur-[120px] opacity-20"></div>
        
        <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 text-2xl font-bold group">
                <div className="bg-white p-1.5 rounded-xl w-10 h-10 flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <img src="/logo.png" className="w-full object-contain" alt="Logo" />
                </div>
                <span>StarTimes</span>
            </Link>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
                <User size={12} /> New User Registration
            </div>
            <h2 className="text-5xl font-black leading-tight tracking-tighter">
                Start your <br/>
                <span className="text-[#F37321]">AI Journey</span> today.
            </h2>
            <p className="text-blue-100/70 font-medium">
                Create an account to manage your subscriptions and experience personalized AI-driven entertainment features.
            </p>
        </div>

        <div className="relative z-10 pt-12 flex items-center gap-10 opacity-50 text-[10px] font-bold uppercase tracking-widest">
            <span>Fast Setup</span>
            <span>Secure Data</span>
            <span>AI Powered</span>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white relative overflow-y-auto">
        <div className="w-full max-w-md space-y-8 py-12">
          <div className="space-y-2">
            <Link to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-primary transition-colors group mb-2">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Login
            </Link>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create Account</h1>
            <p className="text-slate-500 font-medium">Join the StarTimes AI CRM community.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                        placeholder="Jean Claude" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                        placeholder="name@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                    <div className="relative group">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                        <input required type="text" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} 
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                            placeholder="078..." />
                    </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
                <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input required type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                        placeholder="••••••••" />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 px-2 leading-relaxed">
                By registering, you agree to our <span className="text-primary font-bold">Terms of Service</span> and <span className="text-primary font-bold">Privacy Policy</span>.
            </p>

            <button type="submit" disabled={isLoading}
                className="w-full bg-[#F37321] hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:shadow-orange-500/20 flex items-center justify-center gap-3 group active:scale-[0.98]"
            >
                {isLoading ? (
                    <span className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                    <>Create Account <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
            </button>
          </form>

          <div className="pt-6 border-t border-slate-100 text-center">
              <p className="text-sm font-medium text-slate-500">
                Already have an account? <Link to="/login" className="text-[#003359] font-black hover:underline">Sign In</Link>
              </p>
          </div>
        </div>
      </div>
    </div>
  );
}
