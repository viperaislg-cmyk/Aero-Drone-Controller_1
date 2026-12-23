# AERO Drone Controller — Android build

This is the Android-packaged version of the AERO React + Vite controller. Capacitor wraps the existing mobile controller UI in an Android application.

## Build the APK with GitHub Actions

1. Upload the contents of this folder to the root of your GitHub repository (merge the `.github/workflows` folder with any existing workflows; keep your existing Pages workflow if you still need the web version).
2. Commit and push to the `main` branch, or manually run **Build AERO Android APK** from the Actions tab.
3. Open the successful workflow run and download the artifact named **AERO-Drone-Controller-Android-APK**.
4. Extract the artifact and install `app-debug.apk` on your Android phone. Android may ask you to allow installation from that browser/file manager.

This workflow produces a debug APK for testing. A Play Store-ready signed release requires a signing key and a separate release build.

## Connect to the ESP32

The app initially uses `ws://192.168.4.1/ws`. Change this in the app if your ESP32 WebSocket server uses a different address. The ESP32 firmware must implement the app's WebSocket JSON protocol, stabilization, arming checks, motor mixing, and signal-loss failsafe. This APK is a controller interface, not flight firmware.

## Local development

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
