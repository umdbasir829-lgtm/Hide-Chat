import React, { useState } from 'react';
import { Search, AtSign, MessageSquare, ShieldCheck, UserPlus, Check, Phone, Video } from 'lucide-react';
import { User } from '../../types';

interface SearchScreenProps {
  allUsers: User[];
  currentUser: User;
  onStartChatWithUser: (user: User) => void;
  onStartCall: (user: User, type: 'voice' | 'video') => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  allUsers,
  currentUser,
  onStartChatWithUser,
  onStartCall,
}) => {
  const [query, setQuery] = useState('');
  const [requestedUsers, setRequestedUsers] = useState<Record<string, boolean>>({});

  // Filter out current logged in user from search results
  const otherUsers = allUsers.filter((u) => u.id !== currentUser.id && u.username !== currentUser.username);

  const cleanQuery = query.toLowerCase().replace('@', '').trim();
  const filteredUsers = otherUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(cleanQuery) ||
      u.name.toLowerCase().includes(cleanQuery)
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
            placeholder="Search username (e.g. @sarahc)..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
            autoFocus
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        <div className="flex items-center space-x-1.5 text-[11px] text-zinc-400 mb-1">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>WhatsApp-like exact username discovery</span>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 space-y-2">
            <Search size={32} className="mx-auto text-zinc-700" />
            <p className="text-xs">No users found matching "{query}"</p>
            <p className="text-[10px] text-zinc-600">Make sure to type the exact username or name</p>
          </div>
        ) : (
          filteredUsers.map((user) => {
            const isRequested = requestedUsers[user.id];
            return (
              <div
                key={user.id}
                className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between hover:bg-zinc-900 transition"
              >
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="relative shrink-0">
                    <img src={user.avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
                    {user.isOnline && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-semibold truncate">{user.name}</h3>
                    <p className="text-[11px] text-indigo-400 font-mono truncate">@{user.username}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{user.status}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 shrink-0 ml-2">
                  <button
                    onClick={() => onStartCall(user, 'voice')}
                    className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition"
                    title="Audio call"
                  >
                    <Phone size={14} />
                  </button>
                  <button
                    onClick={() => handleToggleRequest(user.id)}
                    className={`p-2 rounded-xl border transition ${
                      isRequested
                        ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
                    }`}
                    title={isRequested ? 'Request sent' : 'Add connection'}
                  >
                    {isRequested ? <Check size={14} /> : <UserPlus size={14} />}
                  </button>
                  <button
                    onClick={() => onStartChatWithUser(user)}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md flex items-center space-x-1 transition"
                  >
                    <MessageSquare size={13} />
                    <span>Chat</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
