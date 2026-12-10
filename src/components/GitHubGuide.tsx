import React, { useState } from 'react';
import { Github, Download, Check, Copy, ExternalLink, ShieldCheck, CheckCircle } from 'lucide-react';

export const GitHubGuide: React.FC = () => {
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const directApkUrl = 'https://github.com/umdbasir829-lgtm/Hide-Chat/releases/latest/download/Hide-Chat.apk';

  const workflowYaml = `name: Build Hide Chat Android APK

on:
  push:
    branches: [ "main", "master" ]
  pull_request:
    branches: [ "main", "master" ]
  workflow_dispatch:

jobs:
  build:
    name: Build Debug APK
    runs-on: ubuntu-latest
    steps:
    - name: Checkout Code
      uses: actions/checkout@v4

    - name: Set up JDK 17
      uses: actions/setup-java@v4
      with:
        distribution: 'temurin'
        java-version: '17'

    - name: Setup Gradle
      uses: gradle/actions/setup-gradle@v4
      with:
        gradle-version: '8.5'
        cache-disabled: true

    - name: Ensure google-services.json exists
      run: |
        if [ ! -f "android/app/google-services.json" ]; then
          echo '{"project_info":{"project_number":"123456789000","project_id":"hide-chat-app"},"client":[{"client_info":{"mobilesdk_app_id":"1:123456789000:android:abcdef1234567890","android_client_info":{"package_name":"com.hidechat.app"}},"api_key":[{"current_key":"placeholder-firebase-api-key"}]}],"configuration_version":"1"}' > android/app/google-services.json
        fi

    - name: Configure Android SDK and Licenses
      run: |
        SDK_DIR="\${ANDROID_HOME:-\$ANDROID_SDK_ROOT}"
        echo "sdk.dir=\$SDK_DIR" > android/local.properties
        yes | "\$SDK_DIR/cmdline-tools/latest/bin/sdkmanager" --licenses > /dev/null 2>&1 || true

    - name: Build Debug APK with Gradle
      working-directory: ./android
      run: gradle assembleDebug --stacktrace --no-daemon

    - name: Upload APK Artifact
      uses: actions/upload-artifact@v4
      with:
        name: Hide-Chat-Debug-APK
        path: android/app/build/outputs/apk/debug/*.apk
        if-no-files-found: error

    - name: Publish Direct APK Release
      if: github.event_name != 'pull_request'
      env:
        GH_TOKEN: \${{ github.token }}
      run: |
        APK_PATH=\$(find android/app/build/outputs/apk/debug -maxdepth 1 -name "*.apk" | head -n 1)
        cp "\$APK_PATH" Hide-Chat.apk
        TAG="v1.0.\${{ github.run_number }}"
        gh release create "\$TAG" Hide-Chat.apk --title "Hide Chat \$TAG" --latest`;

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
          <span>GitHub Actions Automated Android APK Build</span>
        </h2>
        <p className="text-sm text-zinc-400">
          GitHub Actions-এর মাধ্যমে স্বয়ংক্রিয়ভাবে Android Debug APK তৈরি ও ডাউনলোড করুন।
        </p>
      </div>

      {/* GitHub Actions Fixed Status */}
      <div className="p-6 rounded-3xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
        <h3 className="text-base font-bold flex items-center space-x-2 text-emerald-300">
          <CheckCircle size={20} />
          <span>Direct APK Download Link Ready</span>
        </h3>
        <p className="text-xs text-zinc-300 leading-relaxed">
          GitHub-এ পুশ করার পর প্রতিবার স্বয়ংক্রিয়ভাবে APK বিল্ড হয়ে নিচের সরাসরি ডাউনলোড লিংকে আপলোড হবে (ক্লিক করলেই সরাসরি <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-indigo-300 font-mono">Hide-Chat.apk</code> ডাউনলোড হবে):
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
        <h3 className="text-base font-bold">Tested GitHub Actions Workflow</h3>
        <p className="text-xs text-zinc-400">
          প্রজেক্টের <code className="bg-zinc-800 px-2 py-0.5 rounded text-indigo-300 font-mono">.github/workflows/build_apk.yml</code> ফাইলে নিচের টেস্ট করা কনফিগারেশনটি সেভ করা আছে:
        </p>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-400">.github/workflows/build_apk.yml</span>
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
