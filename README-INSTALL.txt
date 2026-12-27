# KDMC Work Tracker – Android-installable PWA package

This package adds PWA installation support to your existing KDMC tracker. It is **not a compiled APK**. It can be installed from Chrome on Android after these files are deployed to your GitHub Pages repository.

## Publish to GitHub Pages
1. Extract this ZIP.
2. Upload/replace `index.html` in the root of your existing repository.
3. Upload `manifest.webmanifest`, `service-worker.js`, and the complete `icons` folder to the same repository root.
4. Commit and push the changes. Keep the existing Google Apps Script URL/configuration in the HTML unchanged.
5. Open: https://rajkadam7927.github.io/SUMEET-ELKOPLAST-KALYAN-MSW-PRIVATE-LIMITED/

## Install on Android
1. Open the link in Google Chrome.
2. Tap ⋮ (three dots).
3. Choose **Install app** or **Add to Home screen**.
4. Confirm. The KDMC Tracker icon will appear on the home screen and open in standalone app mode.

## Important
- Internet is required for Google Sheets / Apps Script task data and updates.
- The service worker caches the app shell only; Google Apps Script requests remain network-only to avoid stale task data.
- This package does not contain an APK. For a shareable `.apk`, the PWA can be wrapped and built/signed separately (for example using PWABuilder or an Android Trusted Web Activity project).
