
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight, Eye, EyeOff, ShieldAlert } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const inputUser = username.trim().toLowerCase();
    const inputPass = password.trim();

    const accounts = [
      { user: 'admin@hultprize-ru.org', pass: 'hultprize2025byNishan' },
      { user: 'mdnishanrahman2002@gmail.com', pass: '7488452nR' }
    ];

    const isValid = accounts.some(acc => acc.user === inputUser && acc.pass === inputPass);

    if (isValid) {
      localStorage.setItem('hult_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Unauthorized access detected.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0512] flex items-center justify-center px-4">
      <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[2.5rem] w-full max-w-md shadow-2xl relative overflow-hidden border border-white/10 animate-fade-in">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10">
            <ShieldAlert className="w-8 h-8 text-[#E4007C]" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase">Admin Console</h2>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-2">Restricted Access</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <div className="relative group">
              <input 
                type="email" 
                name="hp_entry_u" // Obfuscated name to avoid password manager popups
                id="hp_entry_u"
                autoComplete="off"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-all focus:bg-white/10 focus:border-[#E4007C] outline-none placeholder:text-gray-600"
                placeholder="Secure ID"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative group">
              <input 
                type={showPassword ? "text" : "password"}
                name="hp_entry_s" // Obfuscated name to avoid password manager popups
                id="hp_entry_s"
                autoComplete="off"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-all focus:bg-white/10 focus:border-[#E4007C] outline-none placeholder:text-gray-600"
                placeholder="Secure Secret"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full py-4 bg-[#E4007C] text-white font-black rounded-xl hover:bg-[#c9006b] transition-all uppercase text-xs tracking-widest flex items-center justify-center gap-2"
          >
            Authenticate <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
