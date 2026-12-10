import React, { useState } from 'react';
import { User, Shield, AtSign, Edit3, Check, Moon, Sun, Lock, LogOut } from 'lucide-react';
import { User as UserType } from '../../types';

interface ProfileScreenProps {
  currentUser: UserType;
  onUpdateUser: (updated: UserType) => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ currentUser, onUpdateUser, onLogout }) => {
  const [name, setName] = useState(currentUser.name);
  const [status, setStatus] = useState(currentUser.status);
  const [isOnline, setIsOnline] = useState(currentUser.isOnline);
  const [isEditing, setIsEditing] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...currentUser,
      name,
      status,
      isOnline,
    });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Profile & Security</h1>
          <p className="text-[11px] text-zinc-400">Manage account & encryption preferences</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-indigo-400 transition"
        >
          <Edit3 size={18} />
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Avatar & Username Card */}
        <div className="flex flex-col items-center p-6 rounded-3xl bg-zinc-900/50 border border-zinc-800 text-center relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-r from-indigo-600/30 to-purple-600/30" />
          <div className="relative mb-4 mt-4">
            <img
              src={currentUser.avatar}
              alt=""
              className="w-24 h-24 rounded-full object-cover border-4 border-zinc-950 shadow-xl"
            />
            <span className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 border-zinc-950 ${isOnline ? 'bg-emerald-500' : 'bg-zinc-500'}`} />
          </div>

          <h2 className="text-xl font-bold mb-1">{currentUser.name}</h2>
          <p className="text-sm text-indigo-400 font-mono mb-2">@{currentUser.username}</p>
          <p className="text-xs text-zinc-400 max-w-xs">{currentUser.status}</p>
        </div>

        {/* Edit Form */}
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4 p-5 rounded-3xl bg-zinc-900 border border-zinc-800">
            <h3 className="text-sm font-semibold mb-2">Edit Profile Information</h3>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Status Message</label>
              <input
                type="text"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-zinc-300">Online Status</span>
              <button
                type="button"
                onClick={() => setIsOnline(!isOnline)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${isOnline ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${isOnline ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition flex items-center justify-center space-x-2 mt-4"
            >
              <Check size={16} />
              <span>Save Changes</span>
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">End-to-End Encryption</p>
                  <p className="text-xs text-zinc-400">Signal protocol & AES-256 active</p>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-mono">Secure</span>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Lock size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Hidden Chats PIN</p>
                  <p className="text-xs text-zinc-400">Biometric & 4-digit PIN configured</p>
                </div>
              </div>
              <span className="text-xs text-indigo-400">Configured</span>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {isDarkTheme ? <Moon size={20} className="text-indigo-400" /> : <Sun size={20} className="text-amber-400" />}
                <div>
                  <p className="text-sm font-semibold">Theme Mode</p>
                  <p className="text-xs text-zinc-400">{isDarkTheme ? 'Dark AMOLED' : 'Light Theme'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${isDarkTheme ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${isDarkTheme ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <button
              onClick={onLogout}
              className="w-full p-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 flex items-center justify-center space-x-2 transition font-medium text-sm mt-6"
            >
              <LogOut size={18} />
              <span>Sign Out of Hide Chat</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
