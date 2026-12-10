import React, { useState } from 'react';
import { User as UserIcon, AtSign, ArrowRight, Upload, Plus, Camera, AlertCircle, CheckCircle } from 'lucide-react';
import { User } from '../../types';

interface AuthScreenProps {
  onLogin: (user: User) => void;
  existingUsers: User[];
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

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, existingUsers }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(presetAvatars[0]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
  const isUsernameTaken = Boolean(
    cleanUsername && existingUsers.some((u) => u.username.toLowerCase() === cleanUsername)
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedAvatar(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!cleanUsername || cleanUsername.length < 3) {
      setErrorMsg('Username must be at least 3 characters long.');
      return;
    }

    // Strict uniqueness check
    if (isUsernameTaken) {
      setErrorMsg(`@${cleanUsername} is already taken! Choose a unique username.`);
      return;
    }

    const newUser: User = {
      id: 'user_' + Date.now(),
      name: name.trim(),
      username: cleanUsername,
      avatar: selectedAvatar,
      status: 'Available for secure messaging 🔒',
      isOnline: true,
      lastSeen: 'Just now',
    };
    onLogin(newUser);
  };

  return (
    <div className="absolute inset-0 bg-zinc-950 text-white flex flex-col justify-between p-6 z-30 overflow-y-auto">
      <div className="pt-2">
        <h1 className="text-2xl font-bold tracking-tight mb-2">Create Account</h1>
        <p className="text-xs text-zinc-400 mb-6">Unique username and biometric security</p>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center space-x-2 animate-shake">
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar selector with custom upload */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-zinc-400">Profile Picture</label>
              <label className="cursor-pointer text-xs text-indigo-400 hover:text-indigo-300 flex items-center space-x-1 bg-indigo-600/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                <Camera size={14} />
                <span>Upload Custom</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            {/* Grid of Avatars */}
            <div className="grid grid-cols-4 gap-2.5 max-h-36 overflow-y-auto p-1 bg-zinc-900/50 rounded-2xl border border-zinc-800">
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
                onChange={(e) => {
                  setName(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder="Enter your name"
                className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
          </div>

          {/* Username with live duplicate validation */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-zinc-400">Unique Username</label>
              {cleanUsername && (
                <span className={`text-[10px] flex items-center space-x-1 font-medium ${
                  isUsernameTaken ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {isUsernameTaken ? (
                    <>
                      <AlertCircle size={12} />
                      <span>Already taken!</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={12} />
                      <span>Available</span>
                    </>
                  )}
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                <AtSign size={18} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder="e.g. alex_01"
                className={`w-full pl-10 pr-4 py-3 bg-zinc-900 border rounded-xl text-sm text-white focus:outline-none ${
                  isUsernameTaken
                    ? 'border-red-500/70 focus:border-red-500'
                    : cleanUsername
                    ? 'border-emerald-500/50 focus:border-emerald-500'
                    : 'border-zinc-800 focus:border-indigo-500'
                }`}
                required
              />
            </div>
            <p className="text-[10px] text-zinc-500 mt-1">
              Must be unique. No two users can have the same username.
            </p>
          </div>

          <button
            type="submit"
            disabled={isUsernameTaken || !cleanUsername || !name.trim()}
            className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition transform active:scale-98 mt-3"
          >
            <span>Register & Start Chatting</span>
            <ArrowRight size={18} />
          </button>
        </form>
      </div>

      <div className="pt-2 pb-1 text-center text-[11px] text-zinc-500">
        Strict Unique Username Validation • Firebase Firestore
      </div>
    </div>
  );
};
