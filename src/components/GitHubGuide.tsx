import React, { useState } from 'react';
import { Github, Download, Check, Copy, ExternalLink, ShieldCheck } from 'lucide-react';

export const GitHubGuide: React.FC = () => {
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const directApkUrl = 'https://github.com/umdbasir829-lgtm/Chat/releases/latest/download/Hide-Chat.apk';

  const workflowYaml = `name: Build and Release APK

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - name: set up JDK 17
      uses: actions/setup-java@v4
      with:
        distribution: 'temurin'
        java-version: '17'
    - name: Setup Android SDK
      uses: android-actions/setup-android@v3
    - name: Build Release APK
      run: ./gradlew assembleRelease
    - name: Upload Release APK
      uses: softprops/action-gh-release@v1
      if: startsWith(github.ref, 'refs/tags/')
      with:
        files: app/build/outputs/apk/release/app-release.apk
      env:
        GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`;

  const handleCopyWorkflow = () => {
    navigator.clipboard.writeText(workflowYaml);
    setCopiedWorkflow(true);
    setTimeout(() => setCopiedWorkflow(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(directApkUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-white space-y-6">
      <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 backdrop-blur">
        <h2 className="text-xl font-bold mb-1 flex items-center space-x-2">
          <Github className="text-indigo-400" />
          <span>GitHub Releases & Direct APK Download Link</span>
        </h2>
        <p className="text-sm text-zinc-400">
          আপনার GitHub রিপোজিটরি থেকে সরাসরি এপিকে (APK) ডাউনলোডের লিংক জেনারেট করার নিয়ম।
        </p>
      </div>

      {/* Direct Download Link Card */}
      <div className="p-6 rounded-3xl bg-indigo-950/20 border border-indigo-500/30 space-y-3">
        <h3 className="text-base font-bold flex items-center space-x-2 text-indigo-300">
          <Download size={20} />
          <span>আপনার ডাইরেক্ট APK ডাউনলোড লিংক</span>
        </h3>
        <p className="text-xs text-zinc-300">
          আপনি যখন GitHub-এ রিলিজ (Release) পাবলিশ করবেন, তখন ঠিক এই ফরম্যাটে ডাইরেক্ট ডাউনলোড লিংক কাজ করবে:
        </p>
        <div className="flex items-center justify-between bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 font-mono text-xs text-indigo-400 overflow-x-auto">
          <span>{directApkUrl}</span>
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs flex items-center space-x-1 transition"
            >
              {copiedLink ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copiedLink ? 'কপি হয়েছে' : 'কপি'}</span>
            </button>
            <a
              href={directApkUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* GitHub Actions Workflow for Release */}
      <div className="p-6 rounded-3xl bg-zinc-900/50 border border-zinc-800 space-y-3">
        <h3 className="text-base font-bold">GitHub Actions Release Workflow</h3>
        <p className="text-xs text-zinc-400">
          রিপোজিটরিতে <code className="bg-zinc-800 px-2 py-0.5 rounded text-indigo-300 font-mono">.github/workflows/release.yml</code> ফাইল তৈরি করে নিচের কোডটি দিন। ট্যাগ (Tag) पुश করার সাথে সাথে GitHub স্বয়ংক্রিয়ভাবে রিলিজ তৈরি করে APK আপলোড করে দেবে:
        </p>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-400">.github/workflows/release.yml</span>
            <button
              onClick={handleCopyWorkflow}
              className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center space-x-1.5 transition"
            >
              {copiedWorkflow ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copiedWorkflow ? 'কপি হয়েছে!' : 'কোড কপি করুন'}</span>
            </button>
          </div>
          <pre className="p-4 font-mono text-xs text-zinc-300 overflow-x-auto">
            <code>{workflowYaml}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
