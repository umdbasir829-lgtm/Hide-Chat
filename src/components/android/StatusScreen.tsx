import React from 'react';
import { Plus, Camera, Eye, Shield } from 'lucide-react';
import { StatusItem, User } from '../../types';

interface StatusScreenProps {
  statuses: StatusItem[];
  currentUser: User;
}

export const StatusScreen: React.FC<StatusScreenProps> = ({ statuses, currentUser }) => {
  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white overflow-y-auto pb-20">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Updates & Status</h1>
          <p className="text-[11px] text-zinc-400">Secure 24-hour encrypted stories</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* My Status */}
        <div className="flex items-center space-x-3.5 p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <div className="relative">
            <img src={currentUser.avatar} alt="" className="w-13 h-13 rounded-full object-cover border-2 border-indigo-500" />
            <button className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow">
              <Plus size={12} />
            </button>
          </div>
          <div>
            <h3 className="text-sm font-semibold">My Status</h3>
            <p className="text-xs text-zinc-400">Tap to add status update</p>
          </div>
        </div>

        {/* Recent Updates */}
        <div>
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Recent Updates</h3>
          <div className="space-y-3">
            {statuses.map((item) => (
              <div key={item.id} className="flex items-center space-x-3.5 p-3 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-900 transition cursor-pointer">
                <div className={`p-0.5 rounded-full ${item.hasViewed ? 'border-2 border-zinc-700' : 'border-2 border-indigo-500 animate-pulse'}`}>
                  <img src={item.user.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold truncate">{item.user.name}</h3>
                  <p className="text-xs text-zinc-400 truncate">{item.caption} • {item.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
