import React, { useState } from 'react';
import { User as UserIcon, AtSign, ArrowRight, Upload, Plus, Camera } from 'lucide-react';
import { User } from '../../types';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

const presetAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
];

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('Alex Morgan');
  const [username, setUsername] = useState('alexmorgan');
  const [selectedAvatar, setSelectedAvatar] = useState(presetAvatars[0]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedAvatar(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) return;

    const newUser: User = {
      id: 'user_' + Date.now(),
      name: name.trim(),
      username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''),
      avatar: selectedAvatar,
      status: 'Ready for secure private chats 🔒',
      isOnline: true,
      lastSeen: 'Just now',
    };
    onLogin(newUser);
  };

  return (
    <div className="absolute inset-0 bg-zinc-950 text-white flex flex-col justify-between p-6 z-30 overflow-y-auto">
      <div className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight mb-6">Hide Chat Account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar selector with hundreds/grid options & custom upload */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-zinc-400">Select Profile Avatar or Upload</label>
              <label className="cursor-pointer text-xs text-indigo-400 hover:text-indigo-300 flex items-center space-x-1 bg-indigo-600/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                <Camera size={14} />
                <span>Upload Custom</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            {/* Grid of Avatars */}
            <div className="grid grid-cols-4 gap-2.5 max-h-40 overflow-y-auto p-1 bg-zinc-900/50 rounded-2xl border border-zinc-800">
              {presetAvatars.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`relative rounded-xl overflow-hidden aspect-square border-2 transition ${
                    selectedAvatar === av ? 'border-indigo-500 scale-105 ring-2 ring-indigo-500/30' : 'border-zinc-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="avatar" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                <UserIcon size={18} />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                required
              />
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Unique Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                <AtSign size={18} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="unique_username"
                className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                required
              />
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Used for WhatsApp-like exact username search & discovery.</p>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition transform active:scale-98 mt-4"
          >
            <span>Start Messaging Securely</span>
            <ArrowRight size={18} />
          </button>
        </form>
      </div>

      <div className="pt-2 pb-1 text-center text-xs text-zinc-500 flex items-center justify-center space-x-1.5">
        <span>Jetpack Compose • Firebase • WebRTC</span>
      </div>
    </div>
  );
};
