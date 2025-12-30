import { Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { 
    Users, Package, Tv, LogOut, LayoutDashboard, Search, Bell, Settings, 
    ChevronRight, TrendingUp, CreditCard, MoreHorizontal, FileText, 
    MessageSquare, Shield, Activity, Plus, X, Trash2, Edit, Eye, Power, Phone, ThumbsDown, ThumbsUp, Minus,
    BrainCircuit, AlertTriangle, Zap, Filter, Send, CheckCircle, Megaphone, Sparkles, Target, ChevronLeft
} from 'lucide-react';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';
import clsx from 'clsx';

// ... (AddPackageModal, UserModal, ReportsAnalytics, FeedbackIntelligence, Overview, StatCard, PackagesList - KEPT SAME)

function AddPackageModal({ isOpen, onClose, onRefresh }: any) {
    const [formData, setFormData] = useState({ name: '', price: '', description: '' });

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            await api.post('/packages', formData);
            onRefresh();
            onClose();
            setFormData({ name: '', price: '', description: '' });
        } catch (error) { alert('Error creating package'); }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800">New Package</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Package Name</label>
                        <input required type="text" placeholder="e.g. Premium Plus" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Price (RWF)</label>
                        <input required type="number" placeholder="e.g. 15000" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                        <textarea required placeholder="Features included..." className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-secondary hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all">Create Package</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function UserModal({ isOpen, onClose, onRefresh, userToEdit }: any) {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', phoneNumber: '', role: 'client' });
    
    useEffect(() => {
        if (userToEdit) {
            setFormData({ 
                name: userToEdit.name, 
                email: userToEdit.email, 
                password: userToEdit.password, 
                phoneNumber: userToEdit.phoneNumber || '',
                role: userToEdit.role 
            });
        } else {
            setFormData({ name: '', email: '', password: '', phoneNumber: '', role: 'client' });
        }
    }, [userToEdit, isOpen]);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            if (userToEdit) {
                await api.put(`/users/${userToEdit.id}`, formData);
            } else {
                await api.post('/users', formData);
            }
            onRefresh();
            onClose();
        } catch (error) { alert('Error saving user'); }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800">{userToEdit ? 'Edit User' : 'Add New User'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                        <input required type="text" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                        <input required type="email" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                            <input type="text" placeholder="078..." className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
                            <input required={!userToEdit} type="text" className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Role</label>
                        <select className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                            value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                            <option value="client">Client</option>
                            <option value="staff">Staff</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                         <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg shadow-lg hover:shadow-blue-500/30 transition-all">
                            {userToEdit ? 'Save Changes' : 'Add User'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function ReportsAnalytics() {
    const [revenueData, setRevenueData] = useState<any>(null);
    const [segments, setSegments] = useState([]);
    const [insights, setInsights] = useState([]);

    useEffect(() => {
        api.get('/ai/predict-revenue').then(r => setRevenueData(r.data));
        api.get('/ai/segmentation').then(r => setSegments(r.data));
        api.get('/ai/insights').then(r => setInsights(r.data));
    }, []);

    if (!revenueData) return <div className="p-8 text-center text-slate-400">Loading AI Models...</div>;

    const chartData = [
        ...revenueData.history,
        { ...revenueData.prediction, isPrediction: true }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-r from-primary-darker to-primary p-6 rounded-[20px] shadow-lg text-white flex items-center justify-between relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-xl font-bold flex items-center gap-2"><BrainCircuit className="text-secondary" /> AI Prediction Insight</h2>
                    <p className="text-blue-200 mt-1 max-w-xl">
                        Based on linear regression of the last 6 months, our model predicts a 
                        <span className="text-white font-bold text-lg mx-1">{revenueData.growthRate}</span> 
                        revenue growth next month.
                    </p>
                </div>
                <div className="text-right relative z-10">
                    <p className="text-xs uppercase tracking-widest text-blue-300">Predicted Revenue (Jul)</p>
                    <p className="text-4xl font-bold text-secondary">{revenueData.prediction.revenue}M <span className="text-sm text-white">RWF</span></p>
                </div>
                <div className="absolute right-0 top-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100/50">
                    <div className="mb-6">
                        <h3 className="font-bold text-lg text-slate-800">Revenue Forecast</h3>
                        <p className="text-xs text-slate-400 font-medium">Actual vs AI Predicted (in Millions RWF)</p>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.1)' }} />
                                <Line type="monotone" dataKey="revenue" stroke="#0068B3" strokeWidth={3} dot={{ r: 4, fill: '#0068B3', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[20px] shadow-card border border-slate-100/50">
                    <div className="mb-6">
                        <h3 className="font-bold text-lg text-slate-800">Client Segmentation</h3>
                        <p className="text-xs text-slate-400 font-medium">AI clustered user groups</p>
                    </div>
                    <div className="h-64 w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={segments} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                    {segments.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                <RechartsTooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[20px] shadow-card border border-slate-100/50 overflow-hidden">
                <div className="p-8 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2"><Zap size={20} className="text-yellow-500" /> Predictive User Behavior</h2>
                    <p className="text-slate-400 text-xs font-medium mt-1">AI-detected churn risks and upgrade opportunities</p>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                        <tr>
                            <th className="p-6 pl-8">Client</th>
                            <th className="p-6">Risk Score</th>
                            <th className="p-6">Upgrade Potential</th>
                            <th className="p-6">AI Status</th>
                            <th className="p-6">Recommended Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {insights.map((u: any) => (
                            <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="p-6 pl-8 font-bold text-slate-700 text-sm">
                                    {u.name} <br/> <span className="text-slate-400 text-xs font-normal">{u.email}</span>
                                </td>
                                <td className="p-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className={clsx("h-full", u.riskScore > 50 ? "bg-red-500" : "bg-green-500")} style={{ width: `${u.riskScore}%` }}></div>
                                        </div>
                                        <span className="text-xs font-bold">{u.riskScore}%</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                     <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500" style={{ width: `${u.upgradeScore}%` }}></div>
                                        </div>
                                        <span className="text-xs font-bold">{u.upgradeScore}%</span>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <span className={clsx("text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-wider flex items-center gap-1 w-fit", 
                                        u.status.includes('Risk') ? "bg-red-50 text-red-700 border-red-200" : 
                                        u.status.includes('Upgrade') ? "bg-blue-50 text-blue-700 border-blue-200" : 
                                        "bg-slate-50 text-slate-600 border-slate-200")}>
                                        {u.status.includes('Risk') && <AlertTriangle size={10} />}
                                        {u.status}
                                    </span>
                                </td>
                                <td className="p-6 text-xs font-medium text-slate-600">
                                    {u.recommendation}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function FeedbackIntelligence() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [replyText, setReplyText] = useState('');
    const [selectedTicket, setSelectedTicket] = useState<any>(null);

    const refresh = () => api.get('/feedback').then(r => setFeedbacks(r.data));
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

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-[20px] shadow-card border-l-4 border-red-500">
                    <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wide mb-1">Negative Sentiment</h3>
                    <p className="text-2xl font-bold text-slate-800">{feedbacks.filter((f: any) => f.sentiment === 'Negative').length}</p>
                </div>
                 <div className="bg-white p-6 rounded-[20px] shadow-card border-l-4 border-green-500">
                    <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wide mb-1">Positive Sentiment</h3>
                    <p className="text-2xl font-bold text-slate-800">{feedbacks.filter((f: any) => f.sentiment === 'Positive').length}</p>
                </div>
                 <div className="bg-white p-6 rounded-[20px] shadow-card border-l-4 border-blue-500">
                    <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wide mb-1">Total Feedback</h3>
                    <p className="text-2xl font-bold text-slate-800">{feedbacks.length}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
                <div className="bg-white rounded-[20px] shadow-card border border-slate-100 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-lg font-bold text-slate-800">Feedback List</h2>
                        <p className="text-slate-400 text-xs font-medium mt-1">Select item to view AI analysis & reply</p>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {feedbacks.map((f: any) => (
                            <div key={f.id} onClick={() => setSelectedTicket(f)} 
                                 className={clsx("p-4 rounded-xl cursor-pointer border transition-all hover:shadow-md", 
                                     selectedTicket?.id === f.id ? "bg-blue-50 border-blue-200" : "bg-white border-slate-100 hover:bg-slate-50"
                                 )}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className={clsx("flex items-center gap-2 font-bold text-xs", 
                                        f.sentiment === 'Negative' ? "text-red-600" : 
                                        f.sentiment === 'Positive' ? "text-green-600" : "text-slate-500")}>
                                        {f.sentiment === 'Negative' && <ThumbsDown size={14} />}
                                        {f.sentiment === 'Positive' && <ThumbsUp size={14} />}
                                        {f.sentiment}
                                    </div>
                                    <span className={clsx("text-[10px] font-bold px-2 py-0.5 rounded uppercase", 
                                        f.status === 'Responded' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700")}>
                                        {f.status}
                                    </span>
                                </div>
                                <h4 className="font-bold text-slate-800 text-sm mb-1">{f.user?.name || 'Guest'}</h4>
                                <p className="text-xs text-slate-500 line-clamp-2">{f.content}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[20px] shadow-card border border-slate-100 flex flex-col">
                    {selectedTicket ? (
                        <>
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-800">Details</h3>
                                    <p className="text-sm text-slate-500">Category: <span className="font-bold">{selectedTicket.category}</span></p>
                                </div>
                                <div className={clsx("text-xs font-bold px-3 py-1 rounded-full border", 
                                    selectedTicket.priority === 'High' ? "bg-red-50 text-red-600 border-red-200" : "bg-green-50 text-green-600 border-green-200")}>
                                    {selectedTicket.priority} Priority
                                </div>
                            </div>
                            
                            <div className="flex-1 p-6 overflow-y-auto space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0"><Users size={20} /></div>
                                    <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                                        <p className="text-sm text-slate-700">{selectedTicket.content}</p>
                                    </div>
                                </div>

                                {selectedTicket.response && (
                                    <div className="flex gap-4 flex-row-reverse">
                                        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0"><MessageSquare size={20} /></div>
                                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl rounded-tr-none max-w-[80%]">
                                            <p className="text-xs font-bold text-primary mb-1">Response</p>
                                            <p className="text-sm text-slate-700">{selectedTicket.response}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {!selectedTicket.response ? (
                                <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-[20px]">
                                    <textarea 
                                        className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm resize-none" 
                                        rows={3} 
                                        placeholder="Type administrative response..."
                                        value={replyText}
                                        onChange={e => setReplyText(e.target.value)}
                                    />
                                    <div className="flex justify-end mt-2">
                                        <button onClick={sendReply} className="bg-secondary hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-md flex items-center gap-2">
                                            <Send size={16} /> Send Response
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-4 bg-green-50 text-center text-green-700 text-sm font-bold border-t border-green-100">
                                    <CheckCircle size={16} className="inline mr-2" /> Resolved
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <MessageSquare size={48} className="mb-4 opacity-20" />
                            <p>Select a ticket to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function Overview() {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        api.get('/stats/admin').then(r => setStats(r.data));
    }, []);

    if (!stats) return <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-pulse">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white rounded-[20px] shadow-sm"></div>)}
    </div>

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Users" value={stats.totalUsers} trend="+12.5%" icon={<Users className="text-white" size={20} />} color="bg-blue-500" />
                <StatCard title="Packages" value={stats.totalPackages} trend="Live" icon={<Package className="text-white" size={20} />} color="bg-orange-500" />
                <StatCard title="Channels" value={stats.totalChannels} trend="Active" icon={<Tv className="text-white" size={20} />} color="bg-purple-500" />
                <StatCard title="Revenue (RWF)" value={stats.revenue.toLocaleString()} trend="+8.1%" icon={<TrendingUp className="text-white" size={20} />} color="bg-green-500" />
            </div>
             <div className="bg-gradient-to-br from-[#0068B3] to-[#003359] p-8 rounded-[20px] shadow-xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <h3 className="font-bold text-lg mb-1 relative z-10">Administrative Control Center</h3>
                <p className="text-blue-200 text-xs mb-8 relative z-10 font-medium">Global system overview and real-time monitoring</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                     <Link to="/admin/packages" className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all text-xs font-semibold border border-white/5 hover:-translate-y-1">
                        <Package size={24} className="text-secondary" /> Manage Packages
                    </Link>
                     <Link to="/admin/users" className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all text-xs font-semibold border border-white/5 hover:-translate-y-1">
                        <Users size={24} className="text-blue-300" /> User Directory
                    </Link>
                    <div className="bg-white/10 p-4 rounded-xl flex flex-col items-center justify-center gap-2 border border-white/5">
                        <div className="text-2xl font-bold">{stats.feedbacks}</div>
                        <span className="text-[10px] uppercase font-bold text-blue-200">Pending Feedback</span>
                    </div>
                </div>
             </div>
        </div>
    )
}

function StatCard({title, value, trend, icon, color}: any) {
    const isPositive = trend.includes('+');
    return (
        <div className="bg-white p-6 rounded-[20px] shadow-card border border-slate-100/50 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
                <div className={clsx("p-3 rounded-xl shadow-md transition-transform group-hover:scale-110", color)}>{icon}</div>
                <span className={clsx("text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wide", isPositive ? "bg-green-50 text-green-700" : "bg-slate-50 text-slate-500")}>
                    {isPositive && <TrendingUp size={10} />} {trend}
                </span>
            </div>
            <div>
                <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wide mb-1 opacity-80">{title}</h3>
                <p className="text-2xl font-bold text-slate-800 tracking-tight">{value}</p>
            </div>
        </div>
    )
}

function PackagesList() {
    const [pkgs, setPkgs] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const refresh = () => api.get('/packages').then(r => setPkgs(r.data));
    useEffect(() => { refresh() }, []);
    
    const handleDelete = async (id: number) => {
        if(confirm('Are you sure you want to delete this package?')) {
            await api.delete(`/packages/${id}`);
            refresh();
        }
    }

    return (
        <>
        <div className="bg-white rounded-[20px] shadow-card border border-slate-100/50 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">Subscription Packages</h2>
                    <p className="text-slate-400 text-xs font-medium mt-1">Manage pricing tiers</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-secondary hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg hover:shadow-orange-500/30 flex items-center gap-2 uppercase tracking-wide">
                    <Plus size={16} /> Create Package
                </button>
            </div>
            <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                    <tr>
                        <th className="p-6 pl-8">Package Name</th>
                        <th className="p-6">Price (RWF)</th>
                        <th className="p-6">Description</th>
                        <th className="p-6 text-right pr-8">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {pkgs.map((p: any) => (
                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="p-6 pl-8 font-bold text-slate-800 text-sm">{p.name}</td>
                            <td className="p-6 font-mono text-primary font-bold text-sm">{p.price.toLocaleString()}</td>
                            <td className="p-6 text-slate-500 text-sm font-medium">{p.description}</td>
                            <td className="p-6 text-right pr-8 flex justify-end gap-2">
                                <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"><Edit size={16} /></button>
                                <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"><Trash2 size={16} /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <AddPackageModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onRefresh={refresh} />
        </>
    )
}

function ChannelsList() {
    const [chans, setChans] = useState([]);
    const [filteredChans, setFilteredChans] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const pageSize = 10;

    useEffect(() => { 
        api.get('/channels').then(r => {
            setChans(r.data);
            setFilteredChans(r.data);
        }) 
    }, []);

    useEffect(() => {
        let res = chans;
        if(searchTerm) {
            res = res.filter((c: any) => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        if(categoryFilter !== 'All') {
            res = res.filter((c: any) => c.category === categoryFilter);
        }
        setFilteredChans(res);
        setCurrentPage(1);
    }, [searchTerm, categoryFilter, chans]);
    
    const paginatedChans = filteredChans.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const totalPages = Math.ceil(filteredChans.length / pageSize);

    const categories = ['All', 'News', 'Entertainment', 'Sports', 'Movies', 'Lifestyle', 'Religious', 'Youth', 'Local Movies', 'Drama', 'Kids', 'Music', 'Documentary'];

    return (
        <div className="bg-white rounded-[20px] shadow-card border border-slate-100/50 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
             <div className="p-8 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">Channel List</h2>
                    <p className="text-slate-400 text-xs font-medium mt-1">Active channels and assignments</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search channels..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-48"
                            value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    </div>
                    <select className="py-2 px-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md flex items-center gap-2">
                        <Plus size={16} /> Add Channel
                    </button>
                </div>
            </div>
            <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                    <tr>
                        <th className="p-6 pl-8 w-24">No.</th>
                        <th className="p-6">Channel Name</th>
                        <th className="p-6">Category</th>
                        <th className="p-6">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {paginatedChans.length > 0 ? paginatedChans.map((c: any) => (
                        <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-6 pl-8 font-mono text-xs font-bold text-slate-400">#{c.channelNumber?.toString().padStart(3, '0')}</td>
                            <td className="p-6 font-bold text-slate-700 flex items-center gap-4 text-sm">
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shadow-sm border border-slate-100"><Tv size={18} /></div>
                                {c.name}
                            </td>
                            <td className="p-6"><span className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest border bg-slate-50 text-slate-700 border-slate-100">{c.category}</span></td>
                            <td className="p-6"><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span><span className="text-xs font-semibold text-slate-600">Active</span></div></td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={4} className="p-8 text-center text-slate-400">No channels found matching filters.</td>
                        </tr>
                    )}
                </tbody>
            </table>
            </div>
            {/* Pagination UI */}
            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showing {paginatedChans.length} of {filteredChans.length} Channels</p>
                <div className="flex gap-2">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2 rounded-lg bg-white border border-slate-200 disabled:opacity-30 transition-all hover:bg-slate-50 active:scale-95"><ChevronLeft size={16}/></button>
                    <span className="flex items-center px-4 text-sm font-bold text-slate-700">Page {currentPage} of {totalPages}</span>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2 rounded-lg bg-white border border-slate-200 disabled:opacity-30 transition-all hover:bg-slate-50 active:scale-95"><ChevronRight size={16}/></button>
                </div>
            </div>
        </div>
    )
}

function UsersList() {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    const refresh = () => api.get('/users').then(r => {
        setUsers(r.data);
        setFilteredUsers(r.data);
    });
    
    useEffect(() => { refresh() }, []);

    useEffect(() => {
        let res = users;
        if(searchTerm) {
            res = res.filter((u: any) => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        if(roleFilter !== 'All') {
            res = res.filter((u: any) => u.role === roleFilter.toLowerCase());
        }
        if(statusFilter !== 'All') {
            const isActive = statusFilter === 'Active';
            res = res.filter((u: any) => u.isActive === isActive);
        }
        setFilteredUsers(res);
        setCurrentPage(1); // Reset to page 1 on filter
    }, [searchTerm, roleFilter, statusFilter, users]);

    const paginatedUsers = filteredUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const totalPages = Math.ceil(filteredUsers.length / pageSize);

    const handleDelete = async (id: number) => {
        if(confirm('Are you sure you want to delete this user?')) {
            await api.delete(`/users/${id}`);
            refresh();
        }
    }

    const handleToggleActive = async (user: any) => {
        await api.put(`/users/${user.id}`, { isActive: !user.isActive });
        refresh();
    }
    
    const handleEdit = (user: any) => {
        setUserToEdit(user);
        setIsModalOpen(true);
    }
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setUserToEdit(null);
    }

    return (
        <>
        <div className="bg-white rounded-[20px] shadow-card border border-slate-100/50 overflow-hidden">
             <div className="p-8 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">User Accounts</h2>
                    <p className="text-slate-400 text-xs font-medium mt-1">Manage access and permissions</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input type="text" placeholder="Search users..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-48"
                            value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    </div>
                    <select className="py-2 px-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                        <option>All</option>
                        <option>Client</option>
                        <option>Staff</option>
                        <option>Admin</option>
                    </select>
                     <select className="py-2 px-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                        <option>All</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                    <button onClick={() => { setUserToEdit(null); setIsModalOpen(true); }} className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md flex items-center gap-2">
                        <Plus size={16} /> Add User
                    </button>
                </div>
            </div>
             <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                    <tr>
                        <th className="p-6 pl-8">User Profile</th>
                        <th className="p-6">Contact Info</th>
                        <th className="p-6">Role</th>
                        <th className="p-6">Status</th>
                         <th className="p-6 text-right pr-8">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {paginatedUsers.length > 0 ? paginatedUsers.map((u: any) => (
                        <tr key={u.id} className={clsx("hover:bg-slate-50/50 transition-colors", !u.isActive && "opacity-60 bg-slate-50")}>
                            <td className="p-6 pl-8 font-bold text-slate-700 flex items-center gap-4 text-sm">
                                <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-md">{u.name.charAt(0)}</div>
                                <div>
                                    <div>{u.name}</div>
                                    <div className="text-[10px] text-slate-400 font-normal">ID: {u.id}</div>
                                </div>
                            </td>
                            <td className="p-6 text-slate-500 font-medium text-sm">
                                <div className="flex flex-col gap-1">
                                    <span>{u.email}</span>
                                    {u.phoneNumber && <span className="flex items-center gap-1 text-xs text-secondary"><Phone size={10} /> {u.phoneNumber}</span>}
                                </div>
                            </td>
                            <td className="p-6"><span className="uppercase text-[10px] font-bold px-3 py-1.5 rounded-lg border tracking-wide bg-slate-50 text-slate-600 border-slate-100">{u.role}</span></td>
                             <td className="p-6">
                                 <span className={clsx("text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-wider", u.isActive ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200")}>
                                     {u.isActive ? 'Active' : 'Inactive'}
                                 </span>
                             </td>
                             <td className="p-6 text-right pr-8 flex justify-end gap-2">
                                <button onClick={() => handleToggleActive(u)} title={u.isActive ? "Deactivate" : "Activate"} className={clsx("p-2 rounded-lg transition-colors", u.isActive ? "bg-orange-50 text-orange-600 hover:bg-orange-100" : "bg-green-50 text-green-600 hover:bg-green-100")}>
                                    <Power size={16} />
                                </button>
                                <button onClick={() => handleEdit(u)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"><Edit size={16} /></button>
                                <button onClick={() => handleDelete(u.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"><Trash2 size={16} /></button>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={5} className="p-8 text-center text-slate-400">No users found matching filters.</td>
                        </tr>
                    )}
                </tbody>
            </table>
            {/* Pagination UI */}
            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showing {paginatedUsers.length} of {filteredUsers.length} Users</p>
                <div className="flex gap-2">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2 rounded-lg bg-white border border-slate-200 disabled:opacity-30 transition-all hover:bg-slate-50 active:scale-95"><ChevronLeft size={16}/></button>
                    <span className="flex items-center px-4 text-sm font-bold text-slate-700">Page {currentPage} of {totalPages}</span>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2 rounded-lg bg-white border border-slate-200 disabled:opacity-30 transition-all hover:bg-slate-50 active:scale-95"><ChevronRight size={16}/></button>
                </div>
            </div>
        </div>
        <UserModal isOpen={isModalOpen} onClose={handleCloseModal} onRefresh={refresh} userToEdit={userToEdit} />
        </>
    )
}

function NavItem({ to, icon, label, active }: any) {
  return (
    <Link to={to} className={clsx("flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 group relative", active ? "bg-secondary text-white shadow-lg shadow-orange-500/20 font-semibold" : "text-blue-100/70 hover:bg-white/10 hover:text-white font-medium")}>
        <span className={clsx("transition-transform duration-200", active ? "scale-100" : "group-hover:scale-110")}>{icon}</span>
        <span className="text-sm tracking-wide">{label}</span>
        {active && <ChevronRight className="ml-auto text-white/80" size={14} />}
    </Link>
  );
}

function Placeholder({title}: any) {
    return <div className="flex flex-col items-center justify-center h-96 bg-white rounded-[20px] border border-slate-100 shadow-card"><h3 className="text-xl font-bold text-slate-700">{title}</h3><p className="text-slate-400 text-sm mt-2">Under Development</p></div>
}

// --- New Component: AI-Assisted Promotions Manager ---

function PromotionsManager() {
    const [promotions, setPromotions] = useState([]);
    const [formData, setFormData] = useState({ title: '', content: '', targetGroup: 'All' });
    const [aiThinking, setAiThinking] = useState(false);

    const refresh = () => api.get('/promotions').then(r => setPromotions(r.data));
    useEffect(() => { refresh() }, []);

    const handleCreate = async (e: any) => {
        e.preventDefault();
        await api.post('/promotions', formData);
        setFormData({ title: '', content: '', targetGroup: 'All' });
        refresh();
    };

    const handleAiGenerate = async () => {
        setAiThinking(true);
        try {
            const res = await api.get('/promotions/generate-ai');
            const strategy = res.data;
            setFormData({
                title: strategy.title,
                content: strategy.content,
                targetGroup: strategy.targetGroup
            });
        } finally {
            setAiThinking(false);
        }
    };

    const toggleActive = async (id: number) => {
        await api.put(`/promotions/${id}/toggle`);
        refresh();
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Creator Column */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-[20px] shadow-lg text-white">
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Sparkles className="text-yellow-300" /> AI Strategy Generator</h3>
                    <p className="text-indigo-100 text-sm mb-4">Let our AI analyze user behavior and generate the perfect promotion for you.</p>
                    <button 
                        onClick={handleAiGenerate}
                        disabled={aiThinking}
                        className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-md py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 border border-white/30"
                    >
                        {aiThinking ? <span className="animate-pulse">Analyzing Data...</span> : <><BrainCircuit size={18} /> Generate Strategy</>}
                    </button>
                </div>

                <div className="bg-white p-6 rounded-[20px] shadow-card border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4">Create Promotion</h3>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Campaign Title</label>
                            <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Summer Sale" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Content</label>
                            <textarea required rows={4} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                                value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} placeholder="Promo details..." />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Audience</label>
                            <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                value={formData.targetGroup} onChange={e => setFormData({...formData, targetGroup: e.target.value})}>
                                <option>All</option>
                                <option>Loyal</option>
                                <option>New</option>
                                <option>At Risk</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-secondary hover:bg-orange-600 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2">
                            <Megaphone size={18} /> Publish Campaign
                        </button>
                    </form>
                </div>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 bg-white rounded-[20px] shadow-card border border-slate-100 overflow-hidden flex flex-col h-[600px]">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800">Active Campaigns</h2>
                    <p className="text-slate-400 text-xs font-medium mt-1">Manage running promotions</p>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {promotions.map((p: any) => (
                        <div key={p.id} className={clsx("border rounded-xl p-5 transition-all", p.isActive ? "border-slate-200 bg-white" : "border-slate-100 bg-slate-50 opacity-75")}>
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <span className={clsx("p-2 rounded-lg text-white", p.isActive ? "bg-green-500" : "bg-slate-400")}>
                                        <Megaphone size={16} />
                                    </span>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{p.title}</h4>
                                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                                            <Target size={12} /> Target: <span className="font-bold">{p.targetGroup}</span>
                                            <span className="text-slate-300">|</span>
                                            <span>{new Date(p.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => toggleActive(p.id)} className={clsx("text-xs font-bold px-3 py-1 rounded-full border transition-colors", p.isActive ? "bg-green-50 text-green-600 border-green-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200" : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-green-50 hover:text-green-600")}>
                                    {p.isActive ? 'Active' : 'Inactive'}
                                </button>
                            </div>
                            <p className="text-sm text-slate-600 ml-11">{p.content}</p>
                        </div>
                    ))}
                    {promotions.length === 0 && <div className="text-center text-slate-400 py-10">No active promotions. Create one!</div>}
                </div>
            </div>
        </div>
    )
}

export default function AdminDashboard() {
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
                <h1 className="text-xl font-bold tracking-tight text-white leading-none">CRM <span className="text-secondary">ADMIN</span></h1>
                <p className="text-[10px] text-blue-200 mt-1 uppercase tracking-widest font-medium opacity-80">StarTimes Rwanda</p>
            </div>
        </div>
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-white/20">
          <NavItem to="/admin" icon={<LayoutDashboard size={18} />} label="Overview" active={location.pathname === '/admin'} />
          <div className="mt-6 mb-2 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Management</div>
          <NavItem to="/admin/packages" icon={<Package size={18} />} label="Packages" active={location.pathname === '/admin/packages'} />
          <NavItem to="/admin/channels" icon={<Tv size={18} />} label="Channels" active={location.pathname === '/admin/channels'} />
          <NavItem to="/admin/users" icon={<Users size={18} />} label="Users" active={location.pathname === '/admin/users'} />
          <div className="mt-6 mb-2 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Analysis</div>
          <NavItem to="/admin/reports" icon={<FileText size={18} />} label="Reports" active={location.pathname === '/admin/reports'} />
          <NavItem to="/admin/feedback" icon={<MessageSquare size={18} />} label="Feedback Intelligence" active={location.pathname === '/admin/feedback'} />
          <NavItem to="/admin/promotions" icon={<Megaphone size={18} />} label="AI Promotions" active={location.pathname === '/admin/promotions'} />
        </nav>
        <div className="p-4 bg-[#002642]">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm shadow-md border border-white/20">{user.name?.charAt(0) || 'A'}</div>
                <div className="overflow-hidden">
                    <p className="font-semibold text-sm truncate leading-tight">{user.name}</p>
                    <p className="text-[10px] text-blue-300 truncate font-medium">Administrator</p>
                </div>
            </div>
            <button onClick={logout} className="w-full flex items-center justify-center gap-2 p-2 bg-white/5 hover:bg-red-500/90 hover:text-white text-blue-200/80 rounded-lg transition-all duration-200 text-xs font-semibold uppercase tracking-wide">
                <LogOut size={14} /> Sign Out
            </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F4F7FE]">
        <header className="h-20 bg-white/80 backdrop-blur-md flex justify-between items-center px-8 shadow-sm z-10 sticky top-0 border-b border-slate-100/50">
             <div>
               <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                {location.pathname === '/admin' ? 'Dashboard Overview' : 
                 location.pathname.split('/')[2].charAt(0).toUpperCase() + location.pathname.split('/')[2].slice(1).replace('-', ' ')}
               </h2>
               <p className="text-xs text-slate-400 font-medium mt-0.5">{new Date().toDateString()}</p>
            </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-slate-200">
            <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/packages" element={<PackagesList />} />
                <Route path="/channels" element={<ChannelsList />} />
                <Route path="/users" element={<UsersList />} />
                <Route path="/reports" element={<ReportsAnalytics />} />
                <Route path="/feedback" element={<FeedbackIntelligence />} />
                <Route path="/promotions" element={<PromotionsManager />} />
            </Routes>
        </div>
      </main>
    </div>
  );
}