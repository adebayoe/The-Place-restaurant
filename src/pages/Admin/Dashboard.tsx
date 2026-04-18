import { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Utensils, 
  CalendarDays, 
  BookOpen, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  Save, 
  LogOut,
  ChevronRight,
  Eye,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../App';
import { MenuItem, Reservation, BlogPost, SiteSettings } from '../../types';
import { cn } from '../../lib/utils';

export default function AdminDashboard() {
  const { data, refetch, isAdmin, setAdmin } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login');
    }
  }, [isAdmin, navigate]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setAdmin(false);
    navigate('/');
  };

  const navItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'menu', icon: Utensils, label: 'Menu' },
    { id: 'reservations', icon: CalendarDays, label: 'Bookings' },
    { id: 'blog', icon: BookOpen, label: 'Blog' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  if (!data) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black border-r border-white/5 flex flex-col fixed inset-y-0 h-full p-6 z-20">
        <div className="mb-12">
          <span className="text-xl font-serif font-bold text-white tracking-tighter block">THE <span className="text-[#c5a368]">PLACE</span></span>
          <span className="text-white/20 text-[9px] uppercase tracking-widest font-bold">Administration</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all",
                activeTab === item.id 
                  ? "bg-[#c5a368] text-white shadow-lg shadow-[#c5a368]/10" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={18} />
              <span className="text-xs uppercase tracking-widest font-bold">{item.label}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={18} />
          <span className="text-xs uppercase tracking-widest font-bold">Sign Out</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-serif text-white uppercase tracking-tight">
              {navItems.find(n => n.id === activeTab)?.label}
            </h1>
            <p className="text-white/30 text-xs uppercase tracking-widest mt-2">Manage your restaurant CMS</p>
          </div>
          <Link to="/" className="text-white/40 hover:text-white flex items-center space-x-2 text-[10px] uppercase tracking-widest transition-colors">
            <Eye size={14} />
            <span>View Site</span>
          </Link>
        </header>

        <div className="space-y-8">
          {activeTab === 'overview' && <Overview data={data} />}
          {activeTab === 'menu' && <MenuManager items={data.menu} onSave={refetch} />}
          {activeTab === 'reservations' && <ReservationManager reservations={data.reservations} onSave={refetch} />}
          {activeTab === 'blog' && <BlogManager posts={data.blog} onSave={refetch} />}
          {activeTab === 'settings' && <SettingsManager settings={data.settings} onSave={refetch} />}
        </div>
      </main>
    </div>
  );
}

function Overview({ data }: { data: any }) {
  const stats = [
    { label: 'Total Sales', value: '$12,450', change: '+12%', icon: Utensils },
    { label: 'Pending Bookings', value: data.reservations.filter((r: any) => r.status === 'pending').length, change: 'Today', icon: CalendarDays },
    { label: 'Blog Views', value: '1,240', change: '+5%', icon: BookOpen },
    { label: 'Inquiries', value: data.contactSubmissions.length, change: 'New', icon: MessageSquare },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white/[0.03] border border-white/10 p-6 rounded-3xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-white/5 rounded-2xl text-[#c5a368]">
              <stat.icon size={20} />
            </div>
            <span className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">{stat.change}</span>
          </div>
          <h3 className="text-3xl font-serif text-white mb-1">{stat.value}</h3>
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

function MenuManager({ items, onSave }: { items: MenuItem[], onSave: () => void }) {
  const [localItems, setLocalItems] = useState(items);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const saveToSrv = async (newItems: MenuItem[]) => {
    await fetch('/api/admin/menu', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItems)
    });
    onSave();
  };

  const addItem = () => {
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: 'New Dish',
      description: 'Enter description...',
      price: 0,
      category: 'Mains',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1760&auto=format&fit=crop'
    };
    setLocalItems([...localItems, newItem]);
    setIsEditing(newItem.id);
  };

  const removeItem = (id: string) => {
    const updated = localItems.filter(i => i.id !== id);
    setLocalItems(updated);
    saveToSrv(updated);
  };

  const updateItem = (id: string, updates: Partial<MenuItem>) => {
    const updated = localItems.map(i => i.id === id ? { ...i, ...updates } : i);
    setLocalItems(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif text-white">Dish Collection</h2>
        <button onClick={addItem} className="bg-[#c5a368] text-white px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2">
          <Plus size={14} /> <span>Add New Dish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {localItems.map((item) => (
          <div key={item.id} className="bg-white/[0.03] border border-white/5 p-6 rounded-3xl flex gap-6 items-center">
            <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" />
            <div className="flex-1">
              {isEditing === item.id ? (
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                  />
                  <input 
                    className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                    type="number"
                    value={item.price}
                    onChange={(e) => updateItem(item.id, { price: parseFloat(e.target.value) })}
                  />
                  <textarea 
                    className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white text-sm col-span-2 h-20"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  />
                  <input 
                    className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white text-sm col-span-2"
                    value={item.image}
                    onChange={(e) => updateItem(item.id, { image: e.target.value })}
                  />
                </div>
              ) : (
                <>
                  <h4 className="text-white font-serif text-lg">{item.name} <span className="text-[#c5a368] text-sm ml-2">${item.price}</span></h4>
                  <p className="text-white/30 text-xs mt-1">{item.description}</p>
                </>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {isEditing === item.id ? (
                <button onClick={() => { setIsEditing(null); saveToSrv(localItems); }} className="p-3 bg-[#c5a368] text-white rounded-xl"><Check size={18} /></button>
              ) : (
                <button onClick={() => setIsEditing(item.id)} className="p-3 bg-white/5 text-white/50 hover:text-white rounded-xl"><Edit size={18} /></button>
              )}
              <button onClick={() => removeItem(item.id)} className="p-3 bg-red-500/10 text-red-500 rounded-xl"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReservationManager({ reservations, onSave }: { reservations: Reservation[], onSave: () => void }) {
  const [localRes, setLocalRes] = useState(reservations);

  const updateStatus = async (id: string, status: Reservation['status']) => {
    const updated = localRes.map(r => r.id === id ? { ...r, status } : r);
    setLocalRes(updated);
    await fetch('/api/admin/reservations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    });
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif text-white">Booking Management</h2>
        <div className="text-[10px] uppercase tracking-widest text-white/30">Total: {reservations.length}</div>
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold border-b border-white/5">
              <th className="px-6 py-4">Guest</th>
              <th className="px-6 py-4">Date/Time</th>
              <th className="px-6 py-4 text-center">Guests</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {localRes.map((res) => (
              <tr key={res.id} className="text-sm text-white/70 hover:bg-white/[0.01] transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-white">{res.name}</div>
                  <div className="text-[10px] text-white/30 italic">{res.email}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-[#c5a368]">{res.date}</div>
                  <div className="text-[10px]">{res.time}</div>
                </td>
                <td className="px-6 py-4 text-center">{res.guests}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[9px] uppercase font-bold border",
                    res.status === 'confirmed' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                    res.status === 'cancelled' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                    "bg-amber-500/10 text-amber-500 border-amber-500/20"
                  )}>
                    {res.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    {res.status !== 'confirmed' && (
                      <button onClick={() => updateStatus(res.id, 'confirmed')} className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"><Check size={14} /></button>
                    )}
                    {res.status !== 'cancelled' && (
                      <button onClick={() => updateStatus(res.id, 'cancelled')} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"><X size={14} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {localRes.length === 0 && <div className="p-12 text-center text-white/20 uppercase tracking-widest text-xs">No reservations yet</div>}
      </div>
    </div>
  );
}

function BlogManager({ posts, onSave }: { posts: BlogPost[], onSave: () => void }) {
  const [localPosts, setLocalPosts] = useState(posts);
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const saveToSrv = async (newPosts: BlogPost[]) => {
    await fetch('/api/admin/blog', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPosts)
    });
    onSave();
  };

  const addPost = () => {
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: 'New Article',
      content: 'Enter content...',
      date: new Date().toISOString(),
      slug: 'new-article-' + Date.now().toString().slice(-4),
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop'
    };
    setLocalPosts([...localPosts, newPost]);
    setIsEditing(newPost.id);
  };

  const removePost = (id: string) => {
    const updated = localPosts.filter(p => p.id !== id);
    setLocalPosts(updated);
    saveToSrv(updated);
  };

  const updatePost = (id: string, updates: Partial<BlogPost>) => {
    const updated = localPosts.map(p => p.id === id ? { ...p, ...updates } : p);
    setLocalPosts(updated);
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif text-white">Journal</h2>
        <button onClick={addPost} className="bg-[#c5a368] text-white px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2">
          <Plus size={14} /> <span>New Article</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {localPosts.map((post) => (
          <div key={post.id} className="bg-white/[0.03] border border-white/5 p-8 rounded-3xl overflow-hidden">
            {isEditing === post.id ? (
              <div className="space-y-4">
                <input 
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white text-lg font-serif"
                  value={post.title}
                  placeholder="Article Title"
                  onChange={(e) => updatePost(post.id, { title: e.target.value })}
                />
                <textarea 
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white text-sm h-64 resize-none leading-relaxed"
                  value={post.content}
                  placeholder="Article Content"
                  onChange={(e) => updatePost(post.id, { content: e.target.value })}
                />
                <input 
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white text-xs"
                  value={post.image}
                  placeholder="Image URL"
                  onChange={(e) => updatePost(post.id, { image: e.target.value })}
                />
                <div className="flex justify-end space-x-4">
                  <button onClick={() => { setIsEditing(null); saveToSrv(localPosts); }} className="bg-[#c5a368] text-white px-8 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center space-x-2">
                    <Save size={14} /> <span>Save Changes</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-8">
                <img src={post.image} className="w-48 h-32 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h3 className="text-2xl font-serif text-white mb-2">{post.title}</h3>
                  <p className="text-white/30 text-xs mb-4">{new Date(post.date).toLocaleDateString()}</p>
                  <p className="text-white/40 text-sm line-clamp-2 leading-relaxed">{post.content}</p>
                </div>
                <div className="flex flex-col gap-2">
                   <button onClick={() => setIsEditing(post.id)} className="p-3 bg-white/5 text-white/50 hover:text-white rounded-xl transition-all"><Edit size={18} /></button>
                   <button onClick={() => removePost(post.id)} className="p-3 bg-red-500/10 text-red-500 rounded-xl transition-all"><Trash2 size={18} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsManager({ settings, onSave }: { settings: SiteSettings, onSave: () => void }) {
  const [localSettings, setLocalSettings] = useState(settings);

  const save = async () => {
    await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(localSettings)
    });
    onSave();
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-12">
      <div className="max-w-2xl bg-white/[0.03] border border-white/10 p-10 rounded-3xl">
        <h3 className="text-xl font-serif text-white mb-8 border-b border-white/5 pb-4">Theme Configuration</h3>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-xs uppercase tracking-widest text-white/50">Primary Branding Color</span>
            <input 
              type="color" 
              value={localSettings.theme.accent}
              onChange={(e) => setLocalSettings({...localSettings, theme: {...localSettings.theme, accent: e.target.value}})}
              className="w-12 h-12 rounded-lg cursor-pointer bg-transparent border-none"
            />
          </div>
          <div className="flex justify-between items-center text-xs uppercase tracking-widest">
            <span className="text-white/50">Accent Color Preview</span>
            <div className="w-12 h-12 rounded-lg" style={{ backgroundColor: localSettings.theme.accent }}></div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl bg-white/[0.03] border border-white/10 p-10 rounded-3xl">
        <h3 className="text-xl font-serif text-white mb-8 border-b border-white/5 pb-4">Visible Sections</h3>
        <div className="space-y-4">
          {Object.entries(localSettings.sections).map(([key, val]) => (
            <div key={key} className="flex justify-between items-center">
              <span className="text-xs uppercase tracking-widest text-white/50">{key} Section</span>
              <button 
                onClick={() => setLocalSettings({...localSettings, sections: {...localSettings.sections, [key]: !val}})}
                className={cn(
                  "w-14 h-8 rounded-full p-1 transition-all",
                  val ? "bg-[#c5a368]" : "bg-white/10"
                )}
              >
                <div className={cn(
                  "w-6 h-6 bg-white rounded-full transition-all",
                  val ? "ml-6" : "ml-0"
                )}></div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={save}
        className="fixed bottom-10 right-10 bg-[#c5a368] text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[#b08e56] shadow-2xl flex items-center space-x-3"
      >
        <Save size={18} />
        <span>Save System Config</span>
      </button>
    </div>
  );
}
