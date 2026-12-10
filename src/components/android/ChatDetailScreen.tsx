import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Mic, Paperclip, Image as ImageIcon, CheckCheck, Play, Pause, Lock, Eye, EyeOff, FileText, Trash2, Clock, Check } from 'lucide-react';
import { Conversation, Message, User } from '../../types';
import { AudioRecorderModal } from './AudioRecorderModal';
import { UserProfileModal } from './UserProfileModal';

interface ChatDetailScreenProps {
  conversation: Conversation;
  currentUser: User;
  messages: Message[];
  onBack: () => void;
  onSendMessage: (content: string, type?: 'text' | 'voice' | 'image' | 'file', mediaUrl?: string, duration?: number, fileName?: string) => void;
  onStartCall: (type: 'voice' | 'video') => void;
  onToggleHide: (convId: string) => void;
  onDeleteConversation: (convId: string) => void;
  onDeleteMessage: (messageId: string) => void;
}

export const ChatDetailScreen: React.FC<ChatDetailScreenProps> = ({
  conversation,
  currentUser,
  messages,
  onBack,
  onSendMessage,
  onStartCall,
  onToggleHide,
  onDeleteConversation,
  onDeleteMessage,
}) => {
  const [inputText, setInputText] = useState('');
  const [showRecorder, setShowRecorder] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [disappearingModal, setDisappearingModal] = useState(false);
  const [timer, setTimer] = useState<'off' | '24h' | '7d' | '90d'>(conversation.disappearingTimer || 'off');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim(), 'text');
    setInputText('');
  };

  const handleSendImage = () => {
    onSendMessage('Shared image attachment', 'image', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500');
  };

  const handleSendFile = () => {
    onSendMessage('Confidential document attached', 'file', '#', undefined, 'Project_Spec_v4.pdf');
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white relative animate-fadeIn">
      {/* Top Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/95 backdrop-blur sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <ArrowLeft size={18} />
          </button>
          
          <div
            onClick={() => setShowProfileModal(true)}
            className="flex items-center space-x-2.5 cursor-pointer hover:opacity-85 transition"
          >
            <div className="relative">
              <img src={conversation.participant.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
              {conversation.participant.isOnline && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <h2 className="text-xs font-bold truncate">{conversation.participant.name}</h2>
                {conversation.isHidden && <Lock size={12} className="text-indigo-400 shrink-0" />}
              </div>
              <p className="text-[10px] text-zinc-400 truncate">
                {conversation.participant.isOnline ? 'Online' : conversation.participant.lastSeen}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-1 relative shrink-0">
          <button
            onClick={() => onStartCall('voice')}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <Phone size={16} />
          </button>
          <button
            onClick={() => onStartCall('video')}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <Video size={16} />
          </button>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <MoreVertical size={16} />
          </button>

          {/* WhatsApp style Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 top-12 w-48 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl py-2 z-30">
              <button
                onClick={() => {
                  setShowProfileModal(true);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                <span>View Contact Profile</span>
              </button>
              <button
                onClick={() => {
                  onToggleHide(conversation.id);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                {conversation.isHidden ? <Eye size={14} className="text-emerald-400" /> : <EyeOff size={14} className="text-indigo-400" />}
                <span>{conversation.isHidden ? 'Unhide Chat' : 'Hide Conversation'}</span>
              </button>
              <button
                onClick={() => {
                  setDisappearingModal(true);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                <Clock size={14} className="text-indigo-400" />
                <span>Disappearing Messages</span>
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  setShowDeleteConfirm(true);
                }}
                className="w-full px-4 py-2 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-red-400"
              >
                <Trash2 size={14} />
                <span>Delete Chat</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Chat Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-full max-w-xs space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Delete this conversation?</h3>
              <p className="text-xs text-zinc-400 mt-1">
                All messages, voice notes, and media with {conversation.participant.name} will be permanently erased.
              </p>
            </div>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDeleteConversation(conversation.id);
                }}
                className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs text-white font-medium shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disappearing Messages Modal */}
      {disappearingModal && (
        <div className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-full max-w-xs space-y-4">
            <h3 className="text-sm font-bold">Disappearing Messages</h3>
            <p className="text-xs text-zinc-400">New messages will disappear from this chat after the selected duration.</p>
            <div className="space-y-2">
              {(['off', '24h', '7d', '90d'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTimer(t);
                    setDisappearingModal(false);
                  }}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs flex items-center justify-between border ${
                    timer === t ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-semibold' : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                  }`}
                >
                  <span>{t === 'off' ? 'Off' : t}</span>
                  {timer === t && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-zinc-950 to-zinc-950">
        <div className="text-center my-2">
          <span className="text-[10px] bg-zinc-900 text-zinc-400 px-3 py-1 rounded-full border border-zinc-800 font-medium">
            🔒 Messages are end-to-end encrypted
          </span>
        </div>

        {messages.map((msg) => {
          const isMe = msg.senderId === currentUser.id;
          return (
            <div
              key={msg.id}
              className={`flex group items-center ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              {isMe && (
                <button
                  onClick={() => onDeleteMessage(msg.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 mr-1 text-zinc-600 hover:text-red-400 transition"
                  title="Delete message"
                >
                  <Trash2 size={13} />
                </button>
              )}

              <div
                className={`max-w-[78%] rounded-2xl px-4 py-2.5 shadow-sm ${
                  isMe
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-zinc-900 text-zinc-100 rounded-bl-none border border-zinc-800'
                }`}
              >
                {msg.type === 'text' && (
                  <p className="text-xs leading-relaxed">{msg.content}</p>
                )}

                {msg.type === 'image' && (
                  <div className="space-y-2">
                    <img src={msg.mediaUrl} alt="shared" className="rounded-xl object-cover max-h-40 w-full" />
                    <p className="text-[11px] opacity-90">{msg.content}</p>
                  </div>
                )}

                {msg.type === 'voice' && (
                  <div className="flex items-center space-x-3 py-1">
                    <button
                      onClick={() => setIsPlayingAudio(isPlayingAudio === msg.id ? null : msg.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isMe ? 'bg-white/20 text-white' : 'bg-indigo-600/20 text-indigo-400'
                      }`}
                    >
                      {isPlayingAudio === msg.id ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                    <div className="flex-1">
                      <div className="h-1.5 bg-white/20 rounded-full w-28 overflow-hidden">
                        <div className="h-full bg-white w-3/4 rounded-full" />
                      </div>
                      <span className="text-[9px] opacity-80 mt-1 block">Voice Note ({msg.duration}s)</span>
                    </div>
                  </div>
                )}

                {msg.type === 'file' && (
                  <div className="flex items-center space-x-2.5 py-1 bg-black/20 p-2 rounded-xl">
                    <FileText size={20} className={isMe ? 'text-white' : 'text-indigo-400'} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium truncate">{msg.fileName}</p>
                      <span className="text-[9px] opacity-70">Secure Document</span>
                    </div>
                  </div>
                )}

                <div className={`flex items-center justify-end space-x-1 mt-1 text-[9px] ${isMe ? 'text-indigo-200' : 'text-zinc-500'}`}>
                  <span>{msg.timestamp}</span>
                  {isMe && <CheckCheck size={12} className="text-indigo-200" />}
                </div>
              </div>

              {!isMe && (
                <button
                  onClick={() => onDeleteMessage(msg.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 ml-1 text-zinc-600 hover:text-red-400 transition"
                  title="Delete message"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-3 bg-zinc-950 border-t border-zinc-900 flex items-center space-x-2 shrink-0">
        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={handleSendImage}
            className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white transition"
          >
            <ImageIcon size={18} />
          </button>
          <button
            type="button"
            onClick={handleSendFile}
            className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white transition"
          >
            <Paperclip size={18} />
          </button>
        </div>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a secure message..."
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
        />

        {inputText.trim() ? (
          <button
            type="submit"
            className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition"
          >
            <Send size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowRecorder(true)}
            className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-indigo-400 transition"
          >
            <Mic size={18} />
          </button>
        )}
      </form>

      {/* Audio Recorder Modal */}
      {showRecorder && (
        <AudioRecorderModal
          onSendVoice={(audioUrl, duration) => {
            onSendMessage('Voice note', 'voice', audioUrl, duration);
            setShowRecorder(false);
          }}
          onCancel={() => setShowRecorder(false)}
        />
      )}

      {/* User Profile Modal */}
      {showProfileModal && (
        <UserProfileModal
          conversation={conversation}
          onClose={() => setShowProfileModal(false)}
          onStartCall={onStartCall}
        />
      )}
    </div>
  );
};
