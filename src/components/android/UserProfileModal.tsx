import React from 'react';
import { X, Phone, Video, Lock, Shield, AtSign, Bell, UserX } from 'lucide-react';
import { User, Conversation } from '../../types';

interface UserProfileModalProps {
  conversation: Conversation;
  onClose: () => void;
  onStartCall: (type: 'voice' | 'video') => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ conversation, onClose, onStartCall }) => {
  const user = conversation.participant;

  return (
    <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col justify-end text-white animate-fadeIn">
      <div className="bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-6 pt-5 max-h-[85%] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <h2 className="text-sm font-bold">Contact Info</h2>
          <button onClick={onClose} className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300">
            <X size={16} />
          </button>
        </div>

        {/* Big Avatar & Username */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative">
            <img src={user.avatar} alt={user.name} className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500/40 shadow-2xl" />
            {user.isOnline && (
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-950" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold">{user.name}</h3>
            <p className="text-xs text-indigo-400 font-mono mt-0.5">@{user.username}</p>
            <p className="text-xs text-zinc-400 mt-1 max-w-xs">{user.status}</p>
          </div>

          {/* Quick Call Action Buttons */}
          <div className="flex space-x-4 pt-2">
            <button
              onClick={() => {
                onClose();
                onStartCall('voice');
              }}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-850 text-indigo-400 w-20 transition"
            >
              <Phone size={18} />
              <span className="text-[10px] mt-1 font-medium">Audio</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onStartCall('video');
              }}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-850 text-indigo-400 w-20 transition"
            >
              <Video size={18} />
              <span className="text-[10px] mt-1 font-medium">Video</span>
            </button>
          </div>
        </div>

        {/* Details & Encryption */}
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center space-x-3">
            <Shield size={20} className="text-emerald-400" />
            <div>
              <p className="text-xs font-semibold">End-to-End Encrypted</p>
              <p className="text-[10px] text-zinc-400">Messages and calls are secured with Signal protocol</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell size={20} className="text-indigo-400" />
              <div>
                <p className="text-xs font-semibold">Mute Notifications</p>
                <p className="text-[10px] text-zinc-400">Receive alerts from this contact</p>
              </div>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">Off</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center space-x-3 text-red-400 cursor-pointer hover:bg-red-500/20 transition">
            <UserX size={18} />
            <span className="text-xs font-semibold">Block @{user.username}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
