import React from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Plus } from 'lucide-react';
import { CallRecord, User } from '../../types';

interface CallsScreenProps {
  calls: CallRecord[];
  onStartNewCall: (user: User, type: 'voice' | 'video') => void;
}

export const CallsScreen: React.FC<CallsScreenProps> = ({ calls, onStartNewCall }) => {
  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Calls & WebRTC</h1>
          <p className="text-[11px] text-zinc-400">Encrypted audio & video history</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-zinc-900/60 pb-20">
        {calls.map((call) => {
          const remoteUser = call.direction === 'outgoing' ? call.receiver : call.caller;
          return (
            <div key={call.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-zinc-900/50 transition">
              <div className="flex items-center space-x-3.5">
                <img src={remoteUser.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h3 className="text-sm font-semibold mb-0.5">{remoteUser.name}</h3>
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-400">
                    {call.direction === 'incoming' && <PhoneIncoming size={14} className="text-emerald-400" />}
                    {call.direction === 'outgoing' && <PhoneOutgoing size={14} className="text-indigo-400" />}
                    {call.direction === 'missed' && <PhoneMissed size={14} className="text-red-400" />}
                    <span>{call.timestamp}</span>
                    <span>•</span>
                    <span className="font-mono text-[11px]">{call.duration}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onStartNewCall(remoteUser, call.type)}
                  className="p-2.5 rounded-full bg-zinc-900 hover:bg-indigo-600 hover:text-white text-zinc-300 transition"
                >
                  {call.type === 'video' ? <Video size={18} /> : <Phone size={18} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
