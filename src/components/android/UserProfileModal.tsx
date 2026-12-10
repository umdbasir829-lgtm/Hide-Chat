import React from 'react';
import { ArrowLeft, Phone, Video, Lock, Shield, AtSign, Bell, UserX, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { User, Conversation } from '../../types';

interface UserProfileModalProps {
  conversation: Conversation;
  onClose: () => void;
  onStartCall: (type: 'voice' | 'video') => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ conversation, onClose, onStartCall }) => {
  const user = conversation.participant;

  return (
    <div className="absolute inset-0 z-50 bg-zinc-950 text-white flex flex-col animate-fadeIn overflow-hidden">
      {/* Top Header Bar */}
      <div className="px-4 py-3 bg-zinc-950/95 backdrop-blur border-b border-zinc-900 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-sm font-bold">Contact Info</h2>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12">
        {/* Profile Card */}
        <div className="flex flex-col items-center text-center p-5 rounded-3xl bg-zinc-900/60 border border-zinc-800 relative">
          <div className="relative mb-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-indigo-500/40 shadow-xl"
            />
            {user.isOnline && (
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-950" />
            )}
          </div>
          <h3 className="text-lg font-bold text-white">{user.name}</h3>
          <p className="text-xs text-indigo-400 font-mono mt-0.5">@{user.username}</p>
          <p className="text-xs text-zinc-400 mt-2 max-w-xs">{user.status}</p>

          {/* Quick Call Action Buttons */}
          <div className="flex space-x-4 pt-4 w-full max-w-xs justify-center">
            <button
              onClick={() => {
                onClose();
                onStartCall('voice');
              }}
              className="flex-1 flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-indigo-400 transition"
            >
              <Phone size={18} />
              <span className="text-[11px] mt-1 font-medium">Audio Call</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onStartCall('video');
              }}
              className="flex-1 flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-indigo-400 transition"
            >
              <Video size={18} />
              <span className="text-[11px] mt-1 font-medium">Video Call</span>
            </button>
          </div>
        </div>

        {/* Media & Docs Summary */}
        <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between cursor-pointer hover:bg-zinc-900 transition">
          <div className="flex items-center space-x-3">
            <ImageIcon size={18} className="text-indigo-400" />
            <div>
              <p className="text-xs font-semibold">Media, links, and docs</p>
              <p className="text-[10px] text-zinc-400">12 photos, 3 documents</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-zinc-500" />
        </div>

        {/* Security & Notifications */}
        <div className="space-y-2">
          <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center space-x-3">
            <Shield size={18} className="text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold">End-to-End Encryption</p>
              <p className="text-[10px] text-zinc-400">Messages and calls are secured with Signal protocol</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell size={18} className="text-indigo-400 shrink-0" />
              <div>
                <p className="text-xs font-semibold">Mute Notifications</p>
                <p className="text-[10px] text-zinc-400">Receive alerts from this contact</p>
              </div>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">Off</span>
          </div>

          {/* Block Contact */}
          <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center space-x-3 text-red-400 cursor-pointer hover:bg-red-500/20 transition">
            <UserX size={18} />
            <span className="text-xs font-semibold">Block @{user.username}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
