import React, { useState } from 'react';
import { Lock, Search, MoreVertical, ShieldCheck, CheckCheck, Eye, EyeOff, Plus, Settings, Info, LogOut } from 'lucide-react';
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

  const handleHiddenClick = () => {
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
              <button
                onClick={() => {
                  setShowSettingsModal(true);
                  setShowHomeMenu(false);
                }}
                className="w-full px-4 py-2.5 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                <Settings size={16} className="text-indigo-400" />
                <span>App Settings</span>
              </button>
              <button
                onClick={() => {
                  setShowHiddenSection(false);
                  setShowHomeMenu(false);
                }}
                className="w-full px-4 py-2.5 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                <Lock size={16} className="text-indigo-400" />
                <span>Lock Hidden Chats</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Hidden Chats Section Toggle */}
      <div className="px-4 py-3 bg-zinc-900/50 border-b border-zinc-900">
        <button
          onClick={handleHiddenClick}
          className="w-full flex items-center justify-between p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-855 border border-zinc-800 transition shadow-sm"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Lock size={20} />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold flex items-center space-x-1.5">
                <span>Hidden Chats</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono">
                  {hiddenConversations.length}
                </span>
              </p>
              <p className="text-xs text-zinc-400">
                {showHiddenSection ? 'Unlocked (Tap to lock)' : 'Secured with PIN & Biometric'}
              </p>
            </div>
          </div>
          <div>
            {showHiddenSection ? <EyeOff size={18} className="text-indigo-400" /> : <Eye size={18} className="text-zinc-400" />}
          </div>
        </button>
      </div>

      {/* Chat Lists */}
      <div className="flex-1 overflow-y-auto divide-y divide-zinc-900/60 pb-20">
        {/* Hidden Conversations (if unlocked) */}
        {showHiddenSection && (
          <div className="bg-indigo-950/10 border-l-4 border-indigo-600">
            <div className="px-5 py-2 text-[11px] font-semibold text-indigo-400 uppercase tracking-wider bg-indigo-950/20">
              Unlocked Hidden Conversations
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
          Active Conversations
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
