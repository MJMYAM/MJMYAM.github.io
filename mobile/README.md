# Pipetica for Android and iPhone

The same tool as [`../pipetica`](../pipetica) (pipe sizes and schedules, B31.3 allowable pressure, weld time planner with the pass-by-pass animation, joint list), packaged as a native app with [Capacitor](https://capacitorjs.com) 9. It works fully offline: the page, fonts and icons are inside the app.

- App ID: `io.github.mjmyam.borewall` (kept from the Bore & Wall days so updates install over it), name "Pipetica"
- In the app, "Share CSV" saves the joint list and opens the phone's share sheet (mail, WhatsApp, Drive, Files…).
- `pipetica/` is the only source. `npm run sync` copies it into the Android and iOS projects; never edit `www/` or `android/app/src/main/assets/public`.

## Setup

Needs Node 24+. Android needs JDK 21 and the Android SDK (platform 37); iOS needs a Mac with Xcode 26+.

```sh
cd mobile
npm ci
npm run sync            # copy ../pipetica into the apps
```

## Android

```sh
npm run android:debug   # → android/app/build/outputs/apk/debug/app-debug.apk
```

Install the debug APK on a phone: copy it over, open it and allow "install unknown apps" for the file manager or browser.

**Google Play** needs a release bundle signed with your own upload key ($25 one-time Play Console account):

1. Make a key once and keep it safe (losing it means you can't update the app):
   `keytool -genkeypair -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`
2. Create `android/keystore.properties` (git-ignored):
   ```
   storeFile=/full/path/upload.jks
   storePassword=…
   keyAlias=upload
   keyPassword=…
   ```
3. `npm run android:release` → `android/app/build/outputs/bundle/release/app-release.aab`, which you upload to Play Console.

## iPhone and iPad

```sh
npm run ios             # syncs, then opens ios/App/App.xcodeproj in Xcode
```

In Xcode: select the **App** target → Signing & Capabilities → pick your Team. Then:
- **Your own iPhone:** plug it in, choose it as the run target, press Run. A free Apple ID works, but the app expires after 7 days.
- **App Store / TestFlight:** needs the Apple Developer Program ($99/year). Product → Archive → Distribute App.

## Icons and splash

Sources are in `assets/` (blueprint ring icon, navy splash). After changing them: `npm run assets`.

## Automatic builds

`.github/workflows/mobile.yml` builds the Android debug APK and an iOS simulator build on GitHub whenever `pipetica/` or `mobile/` changes. Download them from the run's Artifacts.
