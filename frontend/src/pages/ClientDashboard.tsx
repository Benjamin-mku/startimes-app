import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { 
    User, LogOut, Star, TrendingUp, Tv, MessageSquare, Send, CheckCircle, 
    Megaphone, Bell, CreditCard, Heart, Settings, LayoutGrid, ChevronRight, Save, Sparkles, Search, Filter, Loader2, X, RefreshCw
} from 'lucide-react';
import clsx from 'clsx';

// ... (SyncSubscriptionModal - Kept same)

function SyncSubscriptionModal({ isOpen, onClose, packages, userId, onRefresh }: any) {
    const [selectedPkgId, setSelectedPkgId] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSync = async () => {
        if(!selectedPkgId) return;
        setIsLoading(true);
        try {
            await api.post(`/users/${userId}/subscribe`, { packageId: +selectedPkgId });
            onRefresh(); // Refresh parent data
            onClose();
            alert('Subscription Synced Successfully!');
        } catch (e) { alert('Failed to sync'); } 
        finally { setIsLoading(false); }
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in duration-200">
                <div className="bg-slate-800 p-6 text-white flex justify-between items-center">
                    <h3 className="font-bold">Sync Existing Plan</h3>
                    <button onClick={onClose}><X size={20}/></button>
                </div>
                <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-500">If you paid via USSD or Agent, select your current active plan to update your dashboard.</p>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Package</label>
                        <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                            value={selectedPkgId} onChange={e => setSelectedPkgId(e.target.value)}>
                            <option value="">-- Choose Plan --</option>
                            {packages.map((p: any) => <option key={p.id} value={p.id}>{p.name} ({p.price} RWF)</option>)}
                        </select>
                    </div>
                    <button onClick={handleSync} disabled={isLoading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                        {isLoading ? <Loader2 size={18} className="animate-spin"/> : <><RefreshCw size={18}/> Update Dashboard</>}
                    </button>
                </div>
            </div>
        </div>
    )
}

function PaymentModal({ isOpen, onClose, selectedPackage, userId, onRefresh }: any) {
    const [step, setStep] = useState(1);
    const [smartcard, setSmartcard] = useState('');
    const [phone, setPhone] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [customerName, setCustomerName] = useState('');

    const handleVerify = async (e: any) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/payment/verify', { smartcardNumber: smartcard });
            if (res.data.success) {
                setCustomerName(res.data.data.Customer_Name);
                setStep(2);
            } else { alert(res.data.message); }
        } catch (err) { alert('Verification Failed'); } 
        finally { setIsLoading(false); }
    };

    const handlePay = async () => {
        setIsLoading(true);
        try {
            const res = await api.post('/payment/pay', {
                smartcardNumber: smartcard,
                packageCode: selectedPackage.name,
                amount: selectedPackage.price,
                phone: phone,
                userId: userId 
            });
            if (res.data.success) {
                setStep(3);
                onRefresh(); // <--- CRITICAL: Refresh user data immediately
            }
        } catch (err) { alert('Payment Failed'); }
        finally { setIsLoading(false); }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
                <div className="bg-[#003359] p-6 text-white flex justify-between items-center">
                    <div><h3 className="text-lg font-bold">StarTimes Subscription</h3><p className="text-xs text-blue-200 opacity-80">Secure Payment via VTpass</p></div>
                    <button onClick={onClose}><X size={20}/></button>
                </div>
                <div className="p-8">
                    {step === 1 && (
                        <form onSubmit={handleVerify} className="space-y-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary"><Tv size={32} /></div>
                                <h4 className="text-xl font-bold text-slate-800">Enter Smartcard Details</h4>
                            </div>
                            <input required type="text" maxLength={11} placeholder="Smartcard Number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-mono tracking-widest text-center" value={smartcard} onChange={e => setSmartcard(e.target.value)} />
                            <button type="submit" disabled={isLoading} className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">{isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Verify Smartcard'}</button>
                        </form>
                    )}
                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center"><p className="text-xs font-bold text-blue-400 uppercase">Customer Name</p><p className="text-lg font-bold text-primary">{customerName}</p></div>
                            <div className="flex justify-between border-b py-2"><span className="text-slate-500">Package</span><span className="font-bold">{selectedPackage.name}</span></div>
                            <div className="flex justify-between border-b py-2"><span className="text-slate-500">Amount</span><span className="font-bold text-secondary">{selectedPackage.price.toLocaleString()} RWF</span></div>
                            <input type="text" placeholder="Phone Number (Momo)" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" value={phone} onChange={e => setPhone(e.target.value)} />
                            <button onClick={handlePay} disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">{isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Confirm Payment'}</button>
                        </div>
                    )}
                    {step === 3 && (
                        <div className="text-center space-y-6 py-4">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"><CheckCircle size={40} /></div>
                            <div><h4 className="text-2xl font-bold text-slate-800">Payment Successful!</h4><p className="text-slate-500 mt-2">Your subscription has been activated.</p></div>
                            <button onClick={onClose} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-all">Close</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// --- Main Dashboard ---

export default function ClientDashboard() {
  const [user, setUser] = useState<any>(JSON.parse(localStorage.getItem('user') || '{}'));
  const [activeTab, setActiveTab] = useState('home'); 
  const [rec, setRec] = useState<any>(null);
  const [promotions, setPromotions] = useState([]);
  const [replies, setReplies] = useState([]);
  const [allPackages, setAllPackages] = useState([]);
  const [allChannels, setAllChannels] = useState([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [feedback, setFeedback] = useState({ content: '', category: 'Service' });
  const [submitted, setSubmitted] = useState(false);
  
  // States for new features
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null); 

  // Filter States
  const [channelSearch, setChannelSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterMode, setFilterMode] = useState('all');

  const fetchUserData = () => {
      if(user.id) {
          api.get(`/users/${user.id}`).then(r => setUserData(r.data));
      }
  }

  useEffect(() => {
    if(user.id) {
        fetchUserData(); 
        api.get(`/ai/recommend/${user.id}`).then(res => setRec(res.data));
        api.get('/promotions').then(r => setPromotions(r.data.filter((p: any) => p.isActive)));
        api.get('/feedback').then(r => setReplies(r.data.filter((f: any) => f.user?.id === user.id && f.response)));
        api.get('/packages').then(r => setAllPackages(r.data));
        api.get('/channels').then(r => setAllChannels(r.data));
        try {
            const prefs = JSON.parse(user.preferences || '[]');
            setFavorites(Array.isArray(prefs) ? prefs : []);
        } catch(e) { setFavorites([]); }
    }
  }, [user.id]);

  const handleFeedbackSubmit = async (e: any) => {
      e.preventDefault();
      await api.post('/feedback', { ...feedback, user: user.id });
      setSubmitted(true);
      setFeedback({ content: '', category: 'Service' });
      setTimeout(() => setSubmitted(false), 3000);
  }

  const handleUpdatePackage = (pkg: any) => {
      setSelectedPkg(pkg);
      setIsPaymentOpen(true);
  }

  const toggleFavorite = (id: number) => {
      const newFavs = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
      setFavorites(newFavs);
      api.put(`/users/${user.id}`, { preferences: JSON.stringify(newFavs) });
  }

  const categories = ['All', 'Sports', 'Movies', 'News', 'Kids', 'Entertainment'];
  const displayedChannels = allChannels.filter((c: any) => {
      const matchesSearch = c.name.toLowerCase().includes(channelSearch.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
      const matchesFavorite = filterMode === 'all' || favorites.includes(c.id);
      return matchesSearch && matchesCategory && matchesFavorite;
  });

  return (
     <div className="min-h-screen bg-[#F8FAFC] font-sans flex flex-col">
        <nav className="bg-[#003359] text-white p-4 shadow-lg sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <div className="font-bold text-xl flex items-center gap-2"><div className="bg-white p-1 rounded-lg w-8 h-8 flex items-center justify-center"><img src="/logo.png" className="w-full object-contain" /></div><span>StarTimes <span className="text-secondary">CLIENT</span></span></div>
                <div className="hidden md:flex gap-6">
                    <NavTab label="Home" id="home" active={activeTab} onClick={setActiveTab} />
                    <NavTab label="Subscription" id="subscription" active={activeTab} onClick={setActiveTab} />
                    <NavTab label="Channels" id="channels" active={activeTab} onClick={setActiveTab} />
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => setActiveTab('settings')} className="p-2 hover:bg-white/10 rounded-full transition-colors"><Settings size={20}/></button>
                    <button onClick={() => {localStorage.clear(); window.location.href='/login'}} className="text-xs font-bold uppercase bg-secondary hover:bg-orange-600 px-4 py-2 rounded-lg transition-all shadow-md">Logout</button>
                </div>
            </div>
        </nav>
        
        <main className="flex-1 max-w-6xl mx-auto w-full p-6 space-y-8">
            {activeTab === 'home' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <header>
                        <h1 className="text-3xl font-bold text-slate-800">Hello, {user.name}!</h1>
                        <p className="text-slate-500">Welcome back to your StarTimes digital portal.</p>
                    </header>
                    
                    {/* Promotions */}
                    {promotions.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {promotions.map((p: any) => (
                                <div key={p.id} className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-5 rounded-2xl shadow-lg flex items-center gap-4">
                                    <div className="p-3 bg-white/20 rounded-full"><Megaphone size={28} /></div>
                                    <div><h3 className="font-bold text-lg leading-tight">{p.title}</h3><p className="text-sm opacity-90">{p.content}</p></div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* AI Recommendation */}
                     <div className="bg-gradient-to-br from-[#0068B3] to-[#003359] p-8 rounded-[30px] shadow-xl text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><Star className="text-secondary fill-current" /> AI Recommended</h2>
                                <p className="text-blue-100 mb-6">Our AI analyzed your interests to find the best value plan for you.</p>
                                {rec ? (
                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                                        <div className="flex justify-between items-start mb-2"><span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Confidence: {(rec.matchScore * 100).toFixed(0)}%</span><Sparkles size={16} className="text-secondary" /></div>
                                        <h3 className="text-3xl font-bold text-white mb-1">{rec.recommendedPackage?.name || 'Smart Package'}</h3>
                                        <p className="text-blue-100 text-sm mb-4">{rec.recommendedPackage?.description || 'Best for Sports & Kids'}</p>
                                        <button onClick={() => setActiveTab('subscription')} className="w-full bg-white text-[#003359] font-bold py-2 rounded-xl hover:bg-blue-50 transition-colors">Learn More</button>
                                    </div>
                                ) : <div className="animate-pulse">Analyzing...</div>}
                            </div>
                        </div>
                    </div>

                    {/* Support & Replies (RESTORED SECTION) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Feedback Form */}
                        <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-blue-50 p-3 rounded-full text-primary"><MessageSquare size={24} /></div>
                                <div><h3 className="font-bold text-xl text-slate-800">Get Support</h3><p className="text-slate-400 text-sm">Submit your inquiries to our team</p></div>
                            </div>
                            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                                <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" value={feedback.category} onChange={e => setFeedback({...feedback, category: e.target.value})}>
                                    <option>Signal Issue</option><option>Billing</option><option>Channel Request</option><option>Other</option>
                                </select>
                                <textarea required placeholder="Message..." rows={3} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20" value={feedback.content} onChange={e => setFeedback({...feedback, content: e.target.value})} />
                                <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"><Send size={18} /> Send Feedback</button>
                                {submitted && <p className="text-green-600 text-xs font-bold text-center">Received! We will respond shortly.</p>}
                            </form>
                        </div>

                        {/* Notifications Inbox */}
                        <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100 flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-orange-50 p-3 rounded-full text-secondary"><Bell size={24} /></div>
                                <div><h3 className="font-bold text-xl text-slate-800">Inbox</h3><p className="text-slate-400 text-sm">Replies from StarTimes Staff</p></div>
                            </div>
                            <div className="flex-1 space-y-3 overflow-y-auto max-h-64">
                                {replies.map((r: any) => (
                                    <div key={r.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                        <div className="flex items-center gap-2 text-xs font-bold text-primary mb-1 uppercase tracking-wide"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Official Reply</div>
                                        <p className="text-xs text-slate-500 mb-2 italic">Re: "{r.content}"</p>
                                        <p className="text-sm text-slate-700 font-medium">{r.response}</p>
                                    </div>
                                ))}
                                {replies.length === 0 && <div className="h-full flex flex-col items-center justify-center text-slate-300 py-10"><Bell size={40} className="mb-2 opacity-20" /><p className="text-sm font-medium">No new messages</p></div>}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'subscription' && (
                <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-8">
                    {/* --- Current Subscription Card --- */}
                    <div className="bg-white p-8 rounded-[30px] shadow-card border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center shadow-inner">
                                <CheckCircle size={40} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Plan</p>
                                <h2 className="text-3xl font-bold text-slate-800">
                                    {userData?.currentPackage ? userData.currentPackage.name : 'No Active Plan'}
                                </h2>
                                {userData?.subscriptionExpiry && (
                                    <p className="text-sm text-slate-500 mt-1">Expires: {new Date(userData.subscriptionExpiry).toDateString()}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <span className={clsx("px-4 py-1.5 font-bold rounded-full text-xs uppercase tracking-wide", userData?.currentPackage ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500")}>
                                {userData?.currentPackage ? 'Active' : 'Inactive'}
                            </span>
                            <button onClick={() => setIsSyncOpen(true)} className="text-sm text-blue-600 hover:text-blue-800 font-bold underline decoration-blue-200 hover:decoration-blue-800 transition-all">
                                I subscribed via USSD/Agent?
                            </button>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Available Plans</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {allPackages.map((pkg: any) => (
                                <div key={pkg.id} className={clsx("bg-white p-8 rounded-[30px] shadow-card border-2 flex flex-col transition-all", 
                                    pkg.name === 'Super' ? "border-primary ring-4 ring-primary/5 scale-105 z-10" : "border-transparent hover:border-slate-200")}>
                                    {pkg.name === 'Super' && <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest self-start mb-4">Best Value</span>}
                                    <h3 className="text-xl font-bold text-slate-800">{pkg.name} Package</h3>
                                    <div className="my-6">
                                        <span className="text-4xl font-extrabold text-slate-900">{pkg.price.toLocaleString()}</span>
                                        <span className="text-slate-400 font-bold ml-1">RWF/mo</span>
                                    </div>
                                    <p className="text-slate-500 text-sm mb-8 flex-1">{pkg.description}</p>
                                    <button onClick={() => handleUpdatePackage(pkg)} className={clsx("w-full py-3 rounded-xl font-bold transition-all", 
                                        pkg.name === 'Super' ? "bg-primary text-white shadow-lg shadow-blue-500/30" : "bg-slate-100 text-slate-700 hover:bg-slate-200")}>
                                        Subscribe Now
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'channels' && (
                <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div><h2 className="text-2xl font-bold text-slate-800">Channel Lineup</h2><p className="text-slate-500 text-sm">Browse 140+ world class channels</p></div>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="text" placeholder="Find channel..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-full md:w-48"
                                    value={channelSearch} onChange={e => setChannelSearch(e.target.value)} />
                            </div>
                            <div className="flex bg-white p-1 rounded-lg shadow-sm border border-slate-100">
                                <button onClick={() => setFilterMode('all')} className={clsx("px-4 py-1.5 rounded-md text-sm font-bold transition-colors", filterMode === 'all' ? "bg-primary text-white" : "text-slate-500 hover:bg-slate-50")}>All</button>
                                <button onClick={() => setFilterMode('favorites')} className={clsx("px-4 py-1.5 rounded-md text-sm font-bold transition-colors", filterMode === 'favorites' ? "bg-primary text-white" : "text-slate-500 hover:bg-slate-50")}>Favorites</button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button key={cat} onClick={() => setSelectedCategory(cat)} 
                                className={clsx("px-4 py-2 rounded-full text-xs font-bold border transition-all", 
                                    selectedCategory === cat ? "bg-secondary text-white border-secondary shadow-md shadow-orange-500/20" : "bg-white text-slate-600 border-slate-200 hover:border-secondary hover:text-secondary")}>
                                {cat}
                            </button>
                        ))}
                    </div>
                    {displayedChannels.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {displayedChannels.map((c: any) => (
                                <div key={c.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-all relative">
                                    <button onClick={() => toggleFavorite(c.id)} className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-red-50 transition-colors">
                                        <Heart size={18} className={clsx(favorites.includes(c.id) ? "fill-red-500 text-red-500" : "text-slate-300 group-hover:text-slate-400")} />
                                    </button>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-primary"><Tv size={24}/></div>
                                        <span className="text-[10px] font-mono font-bold text-slate-400">#{c.channelNumber?.toString().padStart(3, '0')}</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 text-sm truncate pr-6">{c.name}</h4>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{c.category}</p>
                                </div>
                            ))}
                        </div>
                    ) : <div className="py-20 text-center text-slate-400"><Filter size={48} className="mx-auto mb-4 opacity-20" /><p>No channels match your filters.</p></div>}
                </div>
            )}

            {activeTab === 'settings' && (
                <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white p-8 rounded-[30px] shadow-card border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Profile Settings</h2>
                        <div className="space-y-6">
                            <div className="flex items-center gap-6 pb-6 border-b border-slate-50">
                                <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold shadow-xl">{user.name.charAt(0)}</div>
                                <button className="text-xs font-bold text-primary hover:underline uppercase tracking-wide">Change Avatar</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label="Full Name" value={user.name} />
                                <Input label="Phone Number" value={user.phoneNumber || '078...'} />
                                <div className="md:col-span-2">
                                    <Input label="Email Address" value={user.email} disabled />
                                </div>
                            </div>
                            <button className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                                <Save size={18} /> Save Profile Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
            
            <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} selectedPackage={selectedPkg} userId={user.id} onRefresh={fetchUserData} />
            <SyncSubscriptionModal isOpen={isSyncOpen} onClose={() => setIsSyncOpen(false)} packages={allPackages} userId={user.id} onRefresh={fetchUserData} />
        </main>
     </div>
  );
}

function NavTab({label, id, active, onClick}: any) {
    const isActive = active === id;
    return (
        <button onClick={() => onClick(id)} className={clsx("text-sm font-bold uppercase tracking-wider transition-all relative pb-1", isActive ? "text-secondary" : "text-blue-200 hover:text-white")}>
            {label}
            {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary animate-in zoom-in"></div>}
        </button>
    )
}

function Input({label, value, disabled}: any) {
    return (
        <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">{label}</label>
            <input disabled={disabled} type="text" defaultValue={value} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50" />
        </div>
    )
}