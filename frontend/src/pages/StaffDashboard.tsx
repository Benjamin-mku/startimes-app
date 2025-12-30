import { Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { 
    LayoutDashboard, Users, Tv, LogOut, Search, Plus, X, 
    ChevronRight, Phone, Mail, UserPlus, Signal, MonitorPlay, MessageSquare, Send, CheckCircle, Sparkles
} from 'lucide-react';
import clsx from 'clsx';

// --- Modals ---

function AddClientModal({ isOpen, onClose, onRefresh }: any) {
    const [formData, setFormData] = useState({ name: '', email: '', password: '123', phoneNumber: '', role: 'client' });

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            await api.post('/users', formData);
            onRefresh();
            onClose();
            setFormData({ name: '', email: '', password: '123', phoneNumber: '', role: 'client' });
        } catch (error) { alert('Error creating client'); }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800">Register New Client</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                        <input required type="text" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                        <input required type="email" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                            <input type="text" placeholder="078..." className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Default Password</label>
                            <input type="text" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all">Register Client</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function AddChannelModal({ isOpen, onClose, onRefresh }: any) {
    const [formData, setFormData] = useState({ name: '', category: 'Entertainment' });

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            await api.post('/channels', formData);
            onRefresh();
            onClose();
            setFormData({ name: '', category: 'Entertainment' });
        } catch (error) { alert('Error adding channel'); }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800">Add New Channel</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Channel Name</label>
                        <input required type="text" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                        <select className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 bg-white"
                            value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                            <option>Sports</option>
                            <option>Movies</option>
                            <option>News</option>
                            <option>Kids</option>
                            <option>Entertainment</option>
                            <option>Documentary</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg hover:shadow-blue-500/30 transition-all">Add Channel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// --- Components ---

function StaffFeedbackManager() {
    const [tickets, setTickets] = useState([]);
    const [replyText, setReplyText] = useState('');
    const [selectedTicket, setSelectedTicket] = useState<any>(null);
    const [isAiThinking, setIsAiThinking] = useState(false);

    const refresh = () => api.get('/feedback').then(r => setTickets(r.data));
    useEffect(() => { refresh() }, []);

    const sendReply = async () => {
        if(!replyText || !selectedTicket) return;
        try {
            await api.put(`/feedback/${selectedTicket.id}/reply`, { response: replyText });
            refresh();
            setSelectedTicket(null);
            setReplyText('');
        } catch (error) { alert('Failed to send reply'); }
    };

    const generateAiReply = async () => {
        if(!selectedTicket) return;
        setIsAiThinking(true);
        try {
            const res = await api.post('/ai/suggest-reply', { content: selectedTicket.content });
            setReplyText(res.data.suggestion);
        } finally {
            setIsAiThinking(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-140px)] animate-in fade-in">
            <div className="bg-white rounded-[20px] shadow-card border border-slate-100 overflow-hidden flex flex-col">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-800">Client Feedback</h2>
                    <p className="text-slate-400 text-sm mt-1">Select a ticket to assist</p>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {tickets.map((t: any) => (
                        <div key={t.id} onClick={() => { setSelectedTicket(t); setReplyText(''); }} 
                             className={clsx("p-4 rounded-xl cursor-pointer border transition-all hover:shadow-md", 
                                 selectedTicket?.id === t.id ? "bg-blue-50 border-blue-200" : "bg-white border-slate-100 hover:bg-slate-50"
                             )}>
                            <div className="flex justify-between items-start mb-2">
                                <span className={clsx("text-[10px] font-bold px-2 py-0.5 rounded uppercase", 
                                    t.status === 'Responded' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700")}>
                                    {t.status}
                                </span>
                                <span className="text-xs text-slate-400">{new Date(t.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h4 className="font-bold text-slate-800 text-sm mb-1">{t.user?.name || 'Guest'}</h4>
                            <p className="text-xs text-slate-500 line-clamp-2">{t.content}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-[20px] shadow-card border border-slate-100 flex flex-col">
                {selectedTicket ? (
                    <>
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">Assisting: {selectedTicket.user?.name || 'Guest'}</h3>
                                <p className="text-sm text-slate-500">Category: <span className="font-bold">{selectedTicket.category}</span></p>
                            </div>
                            <div className={clsx("text-xs font-bold px-3 py-1 rounded-full border", 
                                selectedTicket.priority === 'High' ? "bg-red-50 text-red-600 border-red-200" : "bg-green-50 text-green-600 border-green-200")}>
                                AI {selectedTicket.priority} Priority
                            </div>
                        </div>
                        
                        <div className="flex-1 p-6 overflow-y-auto space-y-6">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"><Users size={20} /></div>
                                <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                                    <p className="text-sm text-slate-700 font-medium leading-relaxed">{selectedTicket.content}</p>
                                </div>
                            </div>

                            {selectedTicket.response && (
                                <div className="flex gap-4 flex-row-reverse">
                                    <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0"><MessageSquare size={20} /></div>
                                    <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
                                        <p className="text-xs font-bold text-orange-600 mb-1 uppercase tracking-wide">Final Response</p>
                                        <p className="text-sm text-slate-700 leading-relaxed">{selectedTicket.response}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {!selectedTicket.response ? (
                            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-[20px] space-y-3">
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type your response below</span>
                                    <button 
                                        onClick={generateAiReply}
                                        disabled={isAiThinking}
                                        className="flex items-center gap-1.5 text-[10px] font-bold text-orange-600 hover:text-orange-700 transition-colors uppercase"
                                    >
                                        <Sparkles size={14} className={clsx(isAiThinking && "animate-spin")} /> {isAiThinking ? 'Generating...' : 'Use AI Suggestion'}
                                    </button>
                                </div>
                                <textarea 
                                    className="w-full p-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-sm resize-none shadow-inner" 
                                    rows={4} 
                                    placeholder="You can edit the AI suggestion or type your own manually..."
                                    value={replyText}
                                    onChange={e => setReplyText(e.target.value)}
                                />
                                <div className="flex justify-end">
                                    <button onClick={sendReply} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-orange-500/30 flex items-center gap-2">
                                        <Send size={16} /> Send Reply
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 bg-green-50 text-center text-green-700 text-sm font-bold border-t border-green-100">
                                <CheckCircle size={16} className="inline mr-2" /> Conversation Closed
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 opacity-50"><MessageSquare size={40} /></div>
                        <p className="font-medium">Select a ticket to assist the client</p>
                    </div>
                )}
            </div>
        </div>
    )
}

function StaffClientManager() {
    const [clients, setClients] = useState([]);
    const [term, setTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const refresh = () => api.get('/users').then(r => {
        setClients(r.data.filter((u: any) => u.role === 'client'));
    });

    useEffect(() => { refresh() }, []);

    const filteredClients = clients.filter((c: any) => 
        c.name.toLowerCase().includes(term.toLowerCase()) || 
        c.email.includes(term) ||
        (c.phoneNumber && c.phoneNumber.includes(term))
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100/50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Client Management</h2>
                    <p className="text-slate-400 text-sm mt-1">Register and assist customers</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-orange-500/30 flex items-center gap-2">
                    <UserPlus size={18} /> Add New Client
                </button>
            </div>

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input type="text" placeholder="Search clients..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 shadow-sm"
                    value={term} onChange={e => setTerm(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClients.map((c: any) => (
                    <div key={c.id} className="bg-white p-6 rounded-[20px] shadow-card border border-slate-100/50 hover:shadow-lg transition-all group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors uppercase">
                                {c.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg leading-tight">{c.name}</h3>
                                <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase">Active</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-slate-500">
                            <p className="flex items-center gap-2"><Mail size={14} className="text-orange-500"/> {c.email}</p>
                            <p className="flex items-center gap-2"><Phone size={14} className="text-orange-500"/> {c.phoneNumber || 'No Phone'}</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-slate-50 flex gap-2">
                            <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 py-2 rounded-lg text-xs font-bold transition-colors uppercase">Details</button>
                            <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-lg text-xs font-bold transition-colors uppercase tracking-wider">Plan</button>
                        </div>
                    </div>
                ))}
            </div>
            <AddClientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onRefresh={refresh} />
        </div>
    )
}

function StaffChannelManager() {
    const [channels, setChannels] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const refresh = () => api.get('/channels').then(r => setChannels(r.data));
    useEffect(() => { refresh() }, []);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100/50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Channel Management</h2>
                    <p className="text-slate-400 text-sm mt-1">Manage lineup and categories</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-blue-500/30 flex items-center gap-2 uppercase tracking-wider">
                    <Signal size={18} /> Add Channel
                </button>
            </div>

            <div className="bg-white rounded-[20px] shadow-card border border-slate-100/50 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                        <tr>
                            <th className="p-6 pl-8 w-24">No.</th>
                            <th className="p-6">Channel Name</th>
                            <th className="p-6">Category</th>
                            <th className="p-6">Signal Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {channels.map((c: any) => (
                            <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="p-6 pl-8 font-mono text-xs font-bold text-slate-400">#{c.channelNumber?.toString().padStart(3, '0')}</td>
                                <td className="p-6 font-bold text-slate-700 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shadow-sm border border-slate-100"><Tv size={18} /></div>
                                    {c.name}
                                </td>
                                <td className="p-6">
                                    <span className={clsx("px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest border", 
                                        c.category === 'Sports' ? "bg-green-50 text-green-700 border-green-100" :
                                        c.category === 'Movies' ? "bg-purple-50 text-purple-700 border-purple-100" :
                                        "bg-slate-50 text-slate-600 border-slate-100"
                                    )}>
                                        {c.category}
                                    </span>
                                </td>
                                <td className="p-6">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
                                        <Signal size={14} /> Excellent
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <AddChannelModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onRefresh={refresh} />
        </div>
    )
}

function Overview() {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        api.get('/stats/staff').then(r => setStats(r.data));
    }, []);

    if (!stats) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
        {[1,2,3].map(i => <div key={i} className="h-32 bg-white rounded-[20px]"></div>)}
    </div>

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-[30px] shadow-card border border-slate-100 flex items-center gap-6 group hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 bg-orange-100 text-orange-600 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <Users size={28} />
                </div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Clients</p>
                    <p className="text-3xl font-black text-slate-800">{stats.totalClients}</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[30px] shadow-card border border-slate-100 flex items-center gap-6 group hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                    <Tv size={28} />
                </div>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Live Channels</p>
                    <p className="text-3xl font-black text-slate-800">{stats.activeChannels}</p>
                </div>
            </div>

             <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-[30px] shadow-lg text-white flex items-center gap-6 group hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 bg-white/20 rounded-2xl">
                    <MessageSquare size={28} />
                </div>
                <div>
                    <p className="text-xs font-bold text-white/80 uppercase tracking-widest mb-1">Pending Inquiries</p>
                    <p className="text-3xl font-black">{stats.pendingFeedback}</p>
                </div>
            </div>
        </div>
    )
}

// --- Main Layout ---

export default function StaffDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => { localStorage.clear(); navigate('/login'); };

  return (
    <div className="flex h-screen bg-[#F4F7FE] font-sans overflow-hidden text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-[#003359] text-white flex flex-col shadow-2xl relative z-20 transition-all duration-300">
        <div className="pt-6 pb-6 flex flex-col items-center">
            <div className="bg-white p-2 rounded-xl shadow-lg mb-3 w-16 h-16 flex items-center justify-center transition-transform hover:scale-105">
                <img src="/logo.png" alt="StarTimes" className="w-full h-full object-contain" />
            </div>
            <div className="text-center">
                <h1 className="text-xl font-bold tracking-tight text-white leading-none">CRM <span className="text-orange-500">STAFF</span></h1>
                <p className="text-[10px] text-blue-200 mt-1 uppercase tracking-widest font-medium opacity-80">Support Portal</p>
            </div>
        </div>
        
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2">
          <NavItem to="/staff" icon={<LayoutDashboard size={18} />} label="Overview" active={location.pathname === '/staff'} />
          <div className="mt-6 mb-2 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Operations</div>
          <NavItem to="/staff/clients" icon={<Users size={18} />} label="Client Management" active={location.pathname === '/staff/clients'} />
          <NavItem to="/staff/channels" icon={<Tv size={18} />} label="Channel List" active={location.pathname === '/staff/channels'} />
          <NavItem to="/staff/feedback" icon={<MessageSquare size={18} />} label="Feedback & Support" active={location.pathname === '/staff/feedback'} />
        </nav>
        
        <div className="p-4 bg-[#002642]">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-sm shadow-md border border-white/20">
                    {user.name?.charAt(0) || 'S'}
                </div>
                <div className="overflow-hidden">
                    <p className="font-semibold text-sm truncate leading-tight">{user.name}</p>
                    <p className="text-[10px] text-blue-300 truncate font-medium">Support Agent</p>
                </div>
            </div>
            <button onClick={logout} className="w-full flex items-center justify-center gap-2 p-2 bg-white/5 hover:bg-red-500/90 hover:text-white text-blue-200/80 rounded-lg transition-all duration-200 text-xs font-semibold uppercase tracking-wide">
                <LogOut size={14} /> Sign Out
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F4F7FE]">
        <header className="h-20 bg-white/80 backdrop-blur-md flex justify-between items-center px-8 shadow-sm z-10 sticky top-0 border-b border-slate-100/50">
             <div>
               <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                {location.pathname === '/staff' ? 'Dashboard Overview' : 
                 location.pathname.split('/')[2].charAt(0).toUpperCase() + location.pathname.split('/')[2].slice(1).replace('-', ' ')}
               </h2>
               <p className="text-xs text-slate-400 font-medium mt-0.5">{new Date().toDateString()}</p>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-slate-200">
            <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/clients" element={<StaffClientManager />} />
                <Route path="/channels" element={<StaffChannelManager />} />
                <Route path="/feedback" element={<StaffFeedbackManager />} />
            </Routes>
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, active }: any) {
  return (
    <Link to={to} className={clsx(
        "flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 group relative",
        active 
            ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20 font-semibold" 
            : "text-blue-100/70 hover:bg-white/10 hover:text-white font-medium"
    )}>
        <span className={clsx("transition-transform duration-200", active ? "scale-100" : "group-hover:scale-110")}>{icon}</span>
        <span className="text-sm tracking-wide">{label}</span>
        {active && <ChevronRight className="ml-auto text-white/80" size={14} />}
    </Link>
  );
}
