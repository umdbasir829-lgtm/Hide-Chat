import React, { useState } from 'react';
import { Shield, User as UserIcon, AtSign, ArrowRight, Sparkles } from 'lucide-react';
import { User } from '../../types';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

const presetAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
];

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('Alex Morgan');
  const [username, setUsername] = useState('alexmorgan');
  const [selectedAvatar, setSelectedAvatar] = useState(presetAvatars[0]);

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
      <div className="pt-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center mb-6 text-indigo-400 shadow-lg shadow-indigo-500/10">
          <Shield size={36} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Hide Chat</h1>
        <p className="text-sm text-zinc-400 mb-8">
          Secure Native Android Messaging with Hidden Conversations & WebRTC Calls.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar selector */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-2">Select Profile Avatar</label>
            <div className="flex space-x-3">
              {presetAvatars.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(av)}
                  className={`relative rounded-full overflow-hidden w-14 h-14 border-2 transition ${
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
            className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition transform active:scale-98 mt-6"
          >
            <span>Start Messaging Securely</span>
            <ArrowRight size={18} />
          </button>
        </form>
      </div>

      <div className="pt-6 pb-2 text-center text-xs text-zinc-500 flex items-center justify-center space-x-1.5">
        <Sparkles size={14} className="text-indigo-400" />
        <span>Jetpack Compose • Firebase • WebRTC</span>
      </div>
    </div>
  );
};
