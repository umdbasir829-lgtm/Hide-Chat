import React, { useState } from 'react';
import { Lock, Search, MoreVertical, ShieldCheck, CheckCheck, Eye, EyeOff, Plus, Settings, Info, LogOut, ShieldAlert } from 'lucide-react';
import { Conversation, User } from '../../types';
import { HiddenChatPinModal } from './HiddenChatPinModal';
import { SettingsModal } from './SettingsModal';

interface ChatListScreenProps {
  conversations: Conversation[];
  onSelectConversation: (conv: Conversation) => void;
  onOpenSearch: () => void;
  currentUser: User;
}

export const ChatListScreen: React.FC<ChatListScreenProps> = ({
  conversations,
  onSelectConversation,
  onOpenSearch,
  currentUser,
}) => {
  const [showHiddenSection, setShowHiddenSection] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showHomeMenu, setShowHomeMenu] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const regularConversations = conversations.filter((c) => !c.isHidden);
  const hiddenConversations = conversations.filter((c) => c.isHidden);

  const handleOpenHiddenFromMenu = () => {
    setShowHomeMenu(false);
    if (showHiddenSection) {
      setShowHiddenSection(false);
    } else {
      setShowPinModal(true);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white relative">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 backdrop-blur sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <img src={currentUser.avatar} alt="me" className="w-9 h-9 rounded-full object-cover border border-indigo-500" />
          <div>
            <h1 className="text-lg font-bold tracking-tight">Hide Chat</h1>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] text-zinc-400">Encrypted Cloud Sync</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 relative">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition"
          >
            <Search size={18} />
          </button>
          <button
            onClick={() => setShowHomeMenu(!showHomeMenu)}
            className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition"
          >
            <MoreVertical size={18} />
          </button>

          {/* Home 3-Dots Dropdown Menu */}
          {showHomeMenu && (
            <div className="absolute right-0 top-12 w-52 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl py-2 z-30">
              {/* Hidden Chats Option inside 3-Dot Menu */}
              <button
                onClick={handleOpenHiddenFromMenu}
                className="w-full px-4 py-2.5 text-left text-xs flex items-center justify-between hover:bg-zinc-800 text-zinc-200 transition"
              >
                <div className="flex items-center space-x-2.5">
                  <Lock size={16} className="text-indigo-400" />
                  <span>{showHiddenSection ? 'Lock Hidden Chats' : 'Hidden Chats'}</span>
                </div>
                {!showHiddenSection && hiddenConversations.length > 0 && (
                  <span className="text-[10px] bg-indigo-600/30 text-indigo-400 font-mono px-2 py-0.5 rounded-full">
                    {hiddenConversations.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setShowSettingsModal(true);
                  setShowHomeMenu(false);
                }}
                className="w-full px-4 py-2.5 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200 transition"
              >
                <Settings size={16} className="text-indigo-400" />
                <span>App Settings</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chat Lists */}
      <div className="flex-1 overflow-y-auto divide-y divide-zinc-900/60 pb-20">
        {/* Hidden Conversations (Only visible when unlocked via 3-dots PIN) */}
        {showHiddenSection && (
          <div className="bg-indigo-950/20 border-l-4 border-indigo-600">
            <div className="px-5 py-2.5 text-[11px] font-semibold text-indigo-400 uppercase tracking-wider bg-indigo-950/30 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Lock size={12} />
                <span>Unlocked Hidden Chats ({hiddenConversations.length})</span>
              </div>
              <button
                onClick={() => setShowHiddenSection(false)}
                className="text-[10px] text-zinc-400 hover:text-white px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800"
              >
                Lock Now
              </button>
            </div>
            {hiddenConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => onSelectConversation(conv)}
                className="px-5 py-3.5 flex items-center space-x-3.5 hover:bg-zinc-900/60 cursor-pointer transition"
              >
                <div className="relative">
                  <img src={conv.participant.avatar} alt="" className="w-13 h-13 rounded-full object-cover" />
                  {conv.participant.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold truncate flex items-center space-x-1.5">
                      <span>{conv.participant.name}</span>
                      <Lock size={12} className="text-indigo-400" />
                    </h3>
                    <span className="text-[11px] text-zinc-500">
                      {conv.lastMessage?.timestamp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-zinc-400 truncate">
                      {conv.lastMessage?.content}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regular Conversations */}
        <div className="px-5 py-2 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider bg-zinc-950">
          Chats
        </div>
        {regularConversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => onSelectConversation(conv)}
            className="px-5 py-3.5 flex items-center space-x-3.5 hover:bg-zinc-900/60 cursor-pointer transition"
          >
            <div className="relative">
              <img src={conv.participant.avatar} alt="" className="w-13 h-13 rounded-full object-cover" />
              {conv.participant.isOnline && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold truncate">{conv.participant.name}</h3>
                <span className="text-[11px] text-zinc-500">
                  {conv.lastMessage?.timestamp}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-400 truncate">
                  {conv.lastMessage?.content}
                </p>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-20 right-5 z-20">
        <button
          onClick={onOpenSearch}
          className="w-14 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl flex items-center justify-center transition transform active:scale-95"
        >
          <Plus size={26} />
        </button>
      </div>

      {/* PIN Modal */}
      {showPinModal && (
        <HiddenChatPinModal
          onSuccess={() => {
            setShowHiddenSection(true);
            setShowPinModal(false);
          }}
          onClose={() => setShowPinModal(false)}
        />
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <SettingsModal onClose={() => setShowSettingsModal(false)} />
      )}
    </div>
  );
};
