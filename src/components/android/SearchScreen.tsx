import React, { useState } from 'react';
import { Search, AtSign, MessageSquare, ShieldCheck, UserPlus, Check } from 'lucide-react';
import { User } from '../../types';

interface SearchScreenProps {
  allUsers: User[];
  onStartChatWithUser: (user: User) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ allUsers, onStartChatWithUser }) => {
  const [query, setQuery] = useState('');
  const [requestedUsers, setRequestedUsers] = useState<Record<string, boolean>>({});

  const filteredUsers = allUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(query.toLowerCase().replace('@', '')) ||
      u.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleToggleRequest = (userId: string) => {
    setRequestedUsers((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white">
      {/* Search Header */}
      <div className="px-5 pt-4 pb-3 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur sticky top-0 z-10">
        <h1 className="text-lg font-bold tracking-tight mb-3">Discover & Connect</h1>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
            <Search size={18} />
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exact username (e.g. @sarahc)..."
            className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500"
            autoFocus
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-3 pb-20">
        <div className="flex items-center space-x-1.5 text-xs text-zinc-400 mb-2">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>WhatsApp-like verified username discovery</span>
        </div>

        {filteredUsers.map((user) => {
          const isRequested = requestedUsers[user.id];
          return (
            <div
              key={user.id}
              className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between hover:bg-zinc-900 transition"
            >
              <div className="flex items-center space-x-3.5">
                <div className="relative">
                  <img src={user.avatar} alt="" className="w-13 h-13 rounded-full object-cover" />
                  {user.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-0.5">{user.name}</h3>
                  <p className="text-xs text-indigo-400 font-mono mb-1">@{user.username}</p>
                  <p className="text-xs text-zinc-400">{user.status}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleRequest(user.id)}
                  className={`p-2.5 rounded-xl border transition ${
                    isRequested
                      ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
                  }`}
                  title={isRequested ? 'Request sent' : 'Send message request'}
                >
                  {isRequested ? <Check size={16} /> : <UserPlus size={16} />}
                </button>
                <button
                  onClick={() => onStartChatWithUser(user)}
                  className="px-3.5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md flex items-center space-x-1.5 transition"
                >
                  <MessageSquare size={14} />
                  <span>Chat</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
