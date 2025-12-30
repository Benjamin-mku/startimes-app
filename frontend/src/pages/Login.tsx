import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../utils/api';
import { Lock, Mail, ChevronRight, Sparkles, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('admin@startimes.rw');
  const [password, setPassword] = useState('123');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      
      if(user.role === 'admin') navigate('/admin');
      else if(user.role === 'staff') navigate('/staff');
      else navigate('/client');
    } catch (err) {
      alert('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* Left Side - Brand Visual */}
      <div className="hidden md:flex md:w-1/2 bg-[#003359] relative p-16 flex-col justify-between text-white overflow-hidden">
        {/* Decorative background */}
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
                <ShieldCheck size={12} /> Secure Access Portal
            </div>
            <h2 className="text-5xl font-black leading-tight tracking-tighter">
                Access your <br/>
                <span className="text-[#F37321]">Smart CRM</span> Suite.
            </h2>
            <p className="text-blue-100/70 font-medium">
                Manage your subscriptions, explore global content, and experience AI-driven entertainment like never before.
            </p>
        </div>

        <div className="relative z-10 pt-12 flex items-center gap-10 opacity-50">
            <div className="flex flex-col"><span className="text-xl font-bold">140+</span><span className="text-[10px] font-bold uppercase tracking-widest">Channels</span></div>
            <div className="flex flex-col"><span className="text-xl font-bold">AI</span><span className="text-[10px] font-bold uppercase tracking-widest">Powered</span></div>
            <div className="flex flex-col"><span className="text-xl font-bold">HD</span><span className="text-[10px] font-bold uppercase tracking-widest">Streaming</span></div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white relative">
        {/* Mobile Logo Only */}
        <div className="md:hidden absolute top-8 left-8">
             <Link to="/" className="flex items-center gap-2 text-xl font-bold text-[#003359]">
                <img src="/logo.png" className="w-8 h-8" alt="Logo" />
                <span>StarTimes</span>
            </Link>
        </div>

        <div className="w-full max-w-md space-y-10">
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-primary transition-colors group mb-4">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
            </Link>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Sign In</h1>
            <p className="text-slate-500 font-medium">Welcome back! Please enter your details.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                        required
                        type="email" 
                        value={email} 
                        onChange={e => setEmail(e.target.value)} 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                        placeholder="admin@startimes.rw"
                    />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
                <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                        required
                        type="password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-slate-700 placeholder:text-slate-300 shadow-inner"
                        placeholder="••••••••"
                    />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary shadow-sm cursor-pointer" />
                    <span className="text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-sm font-bold text-primary hover:text-blue-700 transition-colors">Forgot Password?</button>
            </div>

            <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-[#003359] hover:bg-[#004d85] text-white py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:shadow-blue-900/20 flex items-center justify-center gap-3 group active:scale-[0.98]"
            >
                {isLoading ? (
                    <span className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                    <>Sign In <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                )}
            </button>
          </form>

          <div className="pt-10 border-t border-slate-100 text-center">
              <p className="text-sm font-medium text-slate-500">
                Don't have an account? <Link to="/register" className="text-[#F37321] font-black hover:underline">Register Now</Link>
              </p>
          </div>

          {/* AI Helper Text */}
          <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-center gap-4">
              <div className="p-2 bg-orange-100 text-[#F37321] rounded-lg"><Sparkles size={20}/></div>
              <p className="text-xs font-bold text-orange-800 leading-tight">AI Note: Use default credentials for demonstration purposes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}