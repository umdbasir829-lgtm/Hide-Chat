import React, { useState } from 'react';
import { X, Bell, Lock, Moon, Database, Shield, HelpCircle, Info, Check, Volume2, Smartphone, Download, HardDrive, Key, Trash2 } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [biometricLock, setBiometricLock] = useState(true);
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
      <div className="bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-6 pt-8 max-h-[85%] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 pt-2">
          <div>
            <h2 className="text-lg font-bold">Hide Chat App Settings</h2>
            <p className="text-xs text-zinc-400">Advanced security, audio & storage preferences</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300">
            <X size={18} />
          </button>
        </div>

        {savedSuccess && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center space-x-2">
            <Check size={16} />
            <span>Settings saved and synchronized successfully!</span>
          </div>
        )}

        {cacheCleared && (
          <div className="p-3 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-xl text-xs flex items-center space-x-2">
            <Check size={16} />
            <span>Cache cleared successfully (14.2 MB freed).</span>
          </div>
        )}

        <div className="space-y-4">
          {/* Notifications & Sound */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Notifications & Sound</h3>
            
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Bell size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Push Notifications</p>
                  <p className="text-xs text-zinc-400">FCM instant message alerts</p>
                </div>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${notificationsEnabled ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${notificationsEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Volume2 size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Message Sound & Haptics</p>
                  <p className="text-xs text-zinc-400">Play sound on incoming messages</p>
                </div>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${soundEnabled ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${soundEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Security & Privacy */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Security & Privacy</h3>
            
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Lock size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Biometric & Hidden PIN Lock</p>
                  <p className="text-xs text-zinc-400">Protect hidden conversations</p>
                </div>
              </div>
              <button
                onClick={() => setBiometricLock(!biometricLock)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${biometricLock ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${biometricLock ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Theme & Appearance */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Theme & Appearance</h3>
            
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Moon size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">AMOLED Dark Theme</p>
                  <p className="text-xs text-zinc-400">Pure black battery saver mode</p>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${darkMode ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Storage & Data */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Storage & Data</h3>
            
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <Download size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Auto-Download on Wi-Fi</p>
                  <p className="text-xs text-zinc-400">Photos, Voice Notes & Documents</p>
                </div>
              </div>
              <button
                onClick={() => setAutoDownloadWifi(!autoDownloadWifi)}
                className={`w-12 h-6 rounded-full transition p-0.5 ${autoDownloadWifi ? 'bg-indigo-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition transform ${autoDownloadWifi ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="flex items-center space-x-3">
                <HardDrive size={20} className="text-indigo-400" />
                <div>
                  <p className="text-sm font-semibold">Clear App Cache</p>
                  <p className="text-xs text-zinc-400">Free up local device storage (14.2 MB)</p>
                </div>
              </div>
              <button
                onClick={handleClearCache}
                className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-indigo-400 flex items-center space-x-1 transition"
              >
                <Trash2 size={14} />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition shadow-lg"
        >
          Save & Apply All Settings
        </button>
      </div>
    </div>
  );
};
