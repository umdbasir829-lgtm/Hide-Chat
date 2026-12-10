import React, { useState } from 'react';
import { Code, Download, FileCode, Folder, Copy, Check } from 'lucide-react';
import JSZip from 'jszip';
import { androidFiles } from '../androidFiles';

export const CodeViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string>(Object.keys(androidFiles)[0]);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(androidFiles[selectedFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      const zip = new JSZip();
      for (const [path, content] of Object.entries(androidFiles)) {
        zip.file(path, content);
      }

      // Add README & build instructions
      zip.file('README.md', `# Hide Chat - Android Messaging Application\n\nProfessional native Android messaging application built with Kotlin, Jetpack Compose, Firebase, and WebRTC.\n\n## Setup Instructions\n1. Open Android Studio.\n2. Select Open Existing Project and choose this folder.\n3. Add your google-services.json to the app/ directory.\n4. Build and run on your Android device.`);

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hide-chat-android-source.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 text-white space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 backdrop-blur">
        <div>
          <h2 className="text-xl font-bold mb-1 flex items-center space-x-2">
            <Code className="text-indigo-400" />
            <span>Native Android Source Code & Project Explorer</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Kotlin + Jetpack Compose source files, Hilt DI, WebRTC client, and Firestore repositories.
          </p>
        </div>

        <button
          onClick={handleDownloadZip}
          disabled={isDownloading}
          className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition"
        >
          <Download size={20} />
          <span>{isDownloading ? 'Building ZIP...' : 'Download Android Project (.zip)'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* File Tree Sidebar */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-4 space-y-2 h-[550px] overflow-y-auto">
          <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider px-2 py-1">
            <Folder size={16} className="text-indigo-400" />
            <span>Project Files</span>
          </div>

          <div className="space-y-1 pt-2">
            {Object.keys(androidFiles).map((filePath) => (
              <button
                key={filePath}
                onClick={() => setSelectedFile(filePath)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-mono transition flex items-center space-x-2 truncate ${
                  selectedFile === filePath
                    ? 'bg-indigo-600 text-white font-semibold shadow-md'
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <FileCode size={14} className="shrink-0" />
                <span className="truncate">{filePath}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Code Editor Pane */}
        <div className="md:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl flex flex-col h-[550px] overflow-hidden shadow-2xl">
          <div className="px-6 py-3.5 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-400 font-semibold">{selectedFile}</span>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center space-x-1.5 transition"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="flex-1 overflow-auto p-6 font-mono text-xs text-zinc-300 bg-zinc-950/70 leading-relaxed">
            <pre>
              <code>{androidFiles[selectedFile]}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
