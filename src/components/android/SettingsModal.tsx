import React, { useState } from 'react';
import { X, Bell, Lock, Moon, Database, Shield, HelpCircle, Info, Check, Volume2, Smartphone, Download, HardDrive, Key, Trash2, Music } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [ringtone, setRingtone] = useState('Default (Signal)');
  const [biometricLock, setBiometricLock] = useState(true);
  const [deletePin, setDeletePin] = useState('1234');
  const [darkMode, setDarkMode] = useState(true);
  const [autoDownloadWifi, setAutoDownloadWifi] = useState(true);
  const [selectedColor, setSelectedColor] = useState('indigo');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleClearCache = () => {
    setCacheCleared(true);
    setTimeout(() => setCacheCleared(false), 2000);
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-end text-white animate-fadeIn">
      <div className="bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-5 pt-7 max-h-[85%] overflow-y-auto space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div>
            <h2 className="text-base font-bold">Hide Chat App Settings</h2>
            <p className="text-[11px] text-zinc-400">WhatsApp micro-features, sounds & security PIN</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300">
            <X size={16} />
          </button>
        </div>

        {savedSuccess && (
          <div className="p-2.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center space-x-2">
            <Check size={14} />
            <span>Settings saved successfully!</span>
          </div>
        )}

        {cacheCleared && (
          <div className="p-2.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-xl text-xs flex items-center space-x-2">
            <Check size={14} />
            <span>Cache cleared successfully (14.2 MB freed).</span>
          </div>
        )}

        <div className="space-y-4 pb-4">
          {/* Notifications & Sound (WhatsApp style) */}
          <div className="space-y-2">
            <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Notifications & Sound</h3>
            
            <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Bell size={18} className="text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold">Push Notifications</p>
                  <p className="text-[10px] text-zinc-400">FCM instant message alerts</p>
                </div>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-11 h-6 rounded-full transition p-0.5 ${notificationsEnabled ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${notificationsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Music size={18} className="text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold">Call Ringtone & Message Tone</p>
                  <p className="text-[10px] text-zinc-400">{ringtone}</p>
                </div>
              </div>
              <select
                value={ringtone}
                onChange={(e) => setRingtone(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none"
              >
                <option value="Default (Signal)">Default (Signal)</option>
                <option value="Chime">Chime</option>
                <option value="Echo">Echo</option>
                <option value="Silent">Silent</option>
              </select>
            </div>
          </div>

          {/* Security & Delete PIN */}
          <div className="space-y-2">
            <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Security & Delete PIN</h3>
            
            <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Lock size={18} className="text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold">Biometric & Hidden PIN Lock</p>
                  <p className="text-[10px] text-zinc-400">Protect hidden conversations</p>
                </div>
              </div>
              <button
                onClick={() => setBiometricLock(!biometricLock)}
                className={`w-11 h-6 rounded-full transition p-0.5 ${biometricLock ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${biometricLock ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Key size={18} className="text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold">Chat Deletion Security PIN</p>
                  <p className="text-[10px] text-zinc-400">Require PIN before deleting chats</p>
                </div>
              </div>
              <input
                type="password"
                maxLength={4}
                value={deletePin}
                onChange={(e) => setDeletePin(e.target.value)}
                className="w-16 bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1 text-center text-xs font-mono text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Storage & Data */}
          <div className="space-y-2">
            <h3 className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Storage & Data</h3>
            <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <HardDrive size={18} className="text-indigo-400" />
                <div>
                  <p className="text-xs font-semibold">Clear App Cache</p>
                  <p className="text-[10px] text-zinc-400">Free up local device storage (14.2 MB)</p>
                </div>
              </div>
              <button
                onClick={handleClearCache}
                className="px-2.5 py-1 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-indigo-400 flex items-center space-x-1 transition"
              >
                <Trash2 size={12} />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs transition shadow-lg"
        >
          Save & Apply All Settings
        </button>
      </div>
    </div>
  );
};
