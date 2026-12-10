/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Smartphone, Code, Package, Flame, Shield, Sparkles, Github } from 'lucide-react';
import { AndroidSimulator } from './components/AndroidSimulator';
import { CodeViewer } from './components/CodeViewer';
import { ApkBuilder } from './components/ApkBuilder';
import { FirebaseGuide } from './components/FirebaseGuide';
import { GitHubGuide } from './components/GitHubGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<'simulator' | 'code' | 'apk' | 'github' | 'firebase'>('simulator');

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col selection:bg-indigo-600 selection:text-white">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 text-white">
              <Shield size={24} />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight">HIDE CHAT</h1>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-mono font-semibold">
                  Android v1.0.0
                </span>
              </div>
              <p className="text-xs text-zinc-400">Professional Native Android Messaging Application</p>
            </div>
          </div>

          <nav className="flex items-center space-x-2 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-medium transition ${
                activeTab === 'simulator'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Smartphone size={16} />
              <span>App Simulator</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-medium transition ${
                activeTab === 'code'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Code size={16} />
              <span>Android Source Code</span>
            </button>

            <button
              onClick={() => setActiveTab('apk')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-medium transition ${
                activeTab === 'apk'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Package size={16} />
              <span>Release APK Builder</span>
            </button>

            <button
              onClick={() => setActiveTab('github')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-medium transition ${
                activeTab === 'github'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Github size={16} />
              <span>GitHub & CI/CD</span>
            </button>

            <button
              onClick={() => setActiveTab('firebase')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-medium transition ${
                activeTab === 'firebase'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Flame size={16} />
              <span>Firebase & WebRTC</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'simulator' && <AndroidSimulator />}
        {activeTab === 'code' && <CodeViewer />}
        {activeTab === 'apk' && <ApkBuilder />}
        {activeTab === 'github' && <GitHubGuide />}
        {activeTab === 'firebase' && <FirebaseGuide />}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 px-6 text-center text-xs text-zinc-500 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Hide Chat. Native Android Application (Kotlin + Jetpack Compose + Firebase + WebRTC).</p>
          <div className="flex items-center space-x-1.5">
            <Sparkles size={14} className="text-indigo-400" />
            <span>Production Ready Release</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
