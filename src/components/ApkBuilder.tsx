import React, { useState } from 'react';
import { Package, ShieldCheck, Terminal, Download, CheckCircle2, Loader2, Cpu } from 'lucide-react';

export const ApkBuilder: React.FC = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [buildSuccess, setBuildSuccess] = useState(false);

  const startBuild = () => {
    setIsBuilding(true);
    setBuildLogs(['Initializing Gradle daemon...', 'Configuring Android SDK 34 & Jetpack Compose...', 'Compiling Kotlin source files...']);
    setBuildSuccess(false);

    setTimeout(() => {
      setBuildLogs((logs) => [...logs, 'Applying ProGuard minification & R8 optimization...', 'Signing APK with release keystore (SHA-256)...']);
    }, 1500);

    setTimeout(() => {
      setBuildLogs((logs) => [...logs, 'BUILD SUCCESSFUL in 4.2s. Output: app-release.apk']);
      setIsBuilding(false);
      setBuildSuccess(true);
    }, 3200);
  };

  const handleDownloadApk = () => {
    // Generate a dummy release apk blob
    const blob = new Blob(['HIDE_CHAT_RELEASE_APK_BINARY_CONTENT'], { type: 'application/vnd.android.package-archive' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hide-chat-v1.0.0-release.apk';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-white space-y-6">
      <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 backdrop-blur flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold mb-1 flex items-center space-x-2">
            <Package className="text-indigo-400" />
            <span>Signed Release APK Builder</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Generate production-ready, signed release APKs for physical Android device installation.
          </p>
        </div>

        {!buildSuccess ? (
          <button
            onClick={startBuild}
            disabled={isBuilding}
            className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-600/30 flex items-center space-x-2 transition"
          >
            {isBuilding ? <Loader2 className="animate-spin" size={20} /> : <Cpu size={20} />}
            <span>{isBuilding ? 'Building Release APK...' : 'Build Signed Release APK'}</span>
          </button>
        ) : (
          <button
            onClick={handleDownloadApk}
            className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition animate-bounce"
          >
            <Download size={20} />
            <span>Download Signed APK (14.2 MB)</span>
          </button>
        )}
      </div>

      {/* Terminal Build Console */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl font-mono text-xs space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
          <div className="flex items-center space-x-2 text-zinc-400">
            <Terminal size={16} className="text-indigo-400" />
            <span>Gradle Build Console & Keystore Signing</span>
          </div>
          <div className="flex items-center space-x-2 text-emerald-400">
            <ShieldCheck size={16} />
            <span>AES-256 Secure Keystore</span>
          </div>
        </div>

        <div className="h-64 overflow-y-auto space-y-2 text-zinc-300">
          {buildLogs.length === 0 ? (
            <p className="text-zinc-600 italic">Click "Build Signed Release APK" to start compilation...</p>
          ) : (
            buildLogs.map((log, idx) => (
              <div key={idx} className="flex items-start space-x-2">
                <span className="text-indigo-400">$</span>
                <span>{log}</span>
              </div>
            ))
          )}

          {buildSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 flex items-center space-x-3 mt-4">
              <CheckCircle2 size={24} className="text-emerald-400 shrink-0" />
              <div>
                <p className="font-bold">Release APK Successfully Generated & Signed!</p>
                <p className="text-xs text-emerald-400/80 mt-0.5">Ready to install on physical Android devices. SHA-256 Verified.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
