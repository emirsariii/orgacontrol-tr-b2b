import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import {
  LogOut, Mail, Building2, MessageSquare, Clock,
  CheckCircle, Archive, RefreshCw, Eye, Package,
  Users, TrendingUp, LayoutDashboard
} from 'lucide-react';

// ── Durum rozeti ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    new:      { label: 'Yeni',       cls: 'bg-blue-100 text-blue-700' },
    read:     { label: 'Okundu',     cls: 'bg-yellow-100 text-yellow-700' },
    replied:  { label: 'Yanıtlandı', cls: 'bg-green-100 text-green-700' },
    sent:     { label: 'Gönderildi', cls: 'bg-green-100 text-green-700' },
    archived: { label: 'Arşiv',      cls: 'bg-gray-100 text-gray-600' },
  };
  const s = map[status] || map.new;
  return (
    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${s.cls}`}>
      {s.label}
    </span>
  );
};

// ── Tarih formatlayıcı ────────────────────────────────────────────────────────
const fmt = (iso) => new Date(iso).toLocaleString('tr-TR', {
  day: '2-digit', month: '2-digit', year: 'numeric',
  hour: '2-digit', minute: '2-digit',
});

// ── Giriş Ekranı ─────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin, error }) => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onLogin(email, password);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <LayoutDashboard className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Admin Paneli</h1>
          <p className="text-gray-500 text-sm mt-1">OrgaControl Türkiye</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">E-posta</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@orgacontrol.com.tr"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white
                         placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Şifre</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white
                         placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-900/30 px-4 py-3 rounded-xl">{error}</p>
          )}

          <button
            type="submit" disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold
                       rounded-xl transition-colors disabled:opacity-60"
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ── İletişim Formu Satırı ─────────────────────────────────────────────────────
const ContactRow = ({ row, onUpdate }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <td className="px-4 py-4">
      <p className="font-semibold text-gray-900 text-sm">{row.name}</p>
      <p className="text-xs text-gray-400">{row.email}</p>
    </td>
    <td className="px-4 py-4 text-sm text-gray-600">{row.company || '—'}</td>
    <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
      <p className="truncate">{row.message}</p>
    </td>
    <td className="px-4 py-4"><StatusBadge status={row.status} /></td>
    <td className="px-4 py-4 text-xs text-gray-400 whitespace-nowrap">{fmt(row.created_at)}</td>
    <td className="px-4 py-4">
      <div className="flex gap-1">
        <button title="Okundu işaretle"
          onClick={() => onUpdate(row.id, 'read', 'contact_submissions')}
          className="p-1.5 hover:bg-yellow-100 rounded-lg transition-colors">
          <Eye className="w-4 h-4 text-yellow-600" />
        </button>
        <button title="Yanıtlandı işaretle"
          onClick={() => onUpdate(row.id, 'replied', 'contact_submissions')}
          className="p-1.5 hover:bg-green-100 rounded-lg transition-colors">
          <CheckCircle className="w-4 h-4 text-green-600" />
        </button>
        <button title="Arşivle"
          onClick={() => onUpdate(row.id, 'archived', 'contact_submissions')}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
          <Archive className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </td>
  </tr>
);

// ── Katalog Talebi Satırı ─────────────────────────────────────────────────────
const CatalogRow = ({ row, onUpdate }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <td className="px-4 py-4">
      <p className="font-semibold text-gray-900 text-sm">{row.name}</p>
      <p className="text-xs text-gray-400">{row.email}</p>
    </td>
    <td className="px-4 py-4 text-sm text-gray-600">{row.company || '—'}</td>
    <td className="px-4 py-4 text-sm text-gray-600">{row.sector || '—'}</td>
    <td className="px-4 py-4 text-sm text-gray-600">{row.product || '—'}</td>
    <td className="px-4 py-4"><StatusBadge status={row.status} /></td>
    <td className="px-4 py-4 text-xs text-gray-400 whitespace-nowrap">{fmt(row.created_at)}</td>
    <td className="px-4 py-4">
      <div className="flex gap-1">
        <button title="Gönderildi"
          onClick={() => onUpdate(row.id, 'sent', 'catalog_requests')}
          className="p-1.5 hover:bg-green-100 rounded-lg transition-colors">
          <CheckCircle className="w-4 h-4 text-green-600" />
        </button>
        <button title="Arşivle"
          onClick={() => onUpdate(row.id, 'archived', 'catalog_requests')}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
          <Archive className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </td>
  </tr>
);

// ── İstatistik Kartı ──────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-2xl font-extrabold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 font-semibold">{label}</p>
    </div>
  </div>
);

// ── Ana Admin Paneli ──────────────────────────────────────────────────────────
const AdminPanel = () => {
  const [user,       setUser]       = useState(null);
  const [loginError, setLoginError] = useState('');
  const [tab,        setTab]        = useState('contacts'); // 'contacts' | 'catalogs'
  const [contacts,   setContacts]   = useState([]);
  const [catalogs,   setCatalogs]   = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [filter,     setFilter]     = useState('all'); // 'all' | 'new'

  // Oturum kontrolü
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user || null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // Verileri çek
  const fetchData = async () => {
    setLoading(true);
    const [c, k] = await Promise.all([
      supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
      supabase.from('catalog_requests').select('*').order('created_at', { ascending: false }),
    ]);
    if (c.data) setContacts(c.data);
    if (k.data) setCatalogs(k.data);
    setLoading(false);
  };

  useEffect(() => { if (user) fetchData(); }, [user]);

  // Giriş
  const handleLogin = async (email, password) => {
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError('E-posta veya şifre hatalı.');
  };

  // Çıkış
  const handleLogout = () => supabase.auth.signOut();

  // Durum güncelle
  const handleUpdate = async (id, status, table) => {
    await supabase.from(table).update({ status }).eq('id', id);
    fetchData();
  };

  if (!user) return <LoginScreen onLogin={handleLogin} error={loginError} />;

  const filteredContacts = filter === 'new' ? contacts.filter(c => c.status === 'new') : contacts;
  const filteredCatalogs = filter === 'new' ? catalogs.filter(c => c.status === 'new') : catalogs;
  const newContactCount  = contacts.filter(c => c.status === 'new').length;
  const newCatalogCount  = catalogs.filter(c => c.status === 'new').length;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Header ── */}
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-sm">OrgaControl Admin</p>
            <p className="text-gray-400 text-xs">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchData} title="Yenile"
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-red-400
                       hover:bg-red-900/30 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /> Çıkış
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* ── İstatistikler ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Users}     label="Toplam İletişim"  value={contacts.length}   color="bg-blue-50 text-blue-600" />
          <StatCard icon={Mail}      label="Yeni İletişim"    value={newContactCount}   color="bg-red-50 text-red-500" />
          <StatCard icon={Package}   label="Toplam Katalog"   value={catalogs.length}   color="bg-violet-50 text-violet-600" />
          <StatCard icon={TrendingUp} label="Yeni Katalog"   value={newCatalogCount}   color="bg-orange-50 text-orange-500" />
        </div>

        {/* ── Sekme + Filtre ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex gap-2">
            <button onClick={() => setTab('contacts')}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all
                ${tab === 'contacts' ? 'bg-blue-600 text-white shadow' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
              ✉️ İletişim Talepleri
              {newContactCount > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {newContactCount}
                </span>
              )}
            </button>
            <button onClick={() => setTab('catalogs')}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all
                ${tab === 'catalogs' ? 'bg-blue-600 text-white shadow' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
              📦 Katalog Talepleri
              {newCatalogCount > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {newCatalogCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex gap-2">
            {['all', 'new'].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all
                  ${filter === f ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
                {f === 'all' ? 'Tümü' : '🔴 Yalnızca Yeni'}
              </button>
            ))}
          </div>
        </div>

        {/* ── Tablo ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-gray-400">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3" />
              <p className="text-sm">Veriler yükleniyor...</p>
            </div>
          ) : tab === 'contacts' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Ad / E-posta', 'Firma', 'Mesaj', 'Durum', 'Tarih', 'İşlem'].map(h => (
                      <th key={h} className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-16 text-gray-400 text-sm">Kayıt bulunamadı.</td></tr>
                  ) : filteredContacts.map(row => (
                    <ContactRow key={row.id} row={row} onUpdate={handleUpdate} />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Ad / E-posta', 'Firma', 'Sektör', 'Ürün', 'Durum', 'Tarih', 'İşlem'].map(h => (
                      <th key={h} className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCatalogs.length === 0 ? (
                    <tr><td colSpan={7} className="text-center py-16 text-gray-400 text-sm">Kayıt bulunamadı.</td></tr>
                  ) : filteredCatalogs.map(row => (
                    <CatalogRow key={row.id} row={row} onUpdate={handleUpdate} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
