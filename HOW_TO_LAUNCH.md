# 🚀 How to Launch Your App - Simple Guide

## ✅ You're on Windows - Here are Your Options:

---

## Option 1: Web Browser (Easiest - Works Right Now!) 🌐

**Just run this:**
```bash
npm run web
```

The app will open in your browser automatically! Great for quick testing.

---

## Option 2: iPhone with Expo Go (Recommended!) 📱⭐

**Steps:**

1. **Install Expo Go** on your iPhone from the App Store
   - Search for "Expo Go"
   - Install it

2. **Make sure your iPhone and computer are on the same WiFi**

3. **Run in your terminal:**
```bash
npm start
```

4. **Wait for QR code to appear** in the terminal

5. **Open Expo Go on your iPhone**
   - Tap "Scan QR Code"
   - Scan the QR code from your terminal
   - Your app will load!

---

## Option 3: Android Emulator 🤖

1. **Install Android Studio** from: https://developer.android.com/studio

2. **Create an emulator** in Android Studio

3. **Run:**
```bash
npm run android
```

---

## Option 4: Simple Batch File (Windows) 🪟

**Just double-click:**
```
start-app.bat
```

This will automatically:
- Install dependencies if needed
- Create assets if missing
- Start the server with cleared cache

---

## What Each Button Does 📖

When the Expo server starts, you'll see these options:

```
› Press w │ open web
› Press a │ open Android
› Press r │ reload app
› Press m │ toggle menu
› Press ? │ show all commands
```

- **Press 'w'** = Opens in your web browser ⚡
- **Press 'a'** = Opens in Android emulator
- **QR Code** = Scan with Expo Go on iPhone
- **Press 'r'** = Reload the app
- **Press Ctrl+C** = Stop the server

---

## Troubleshooting 🛠️

### Server Won't Start?
```bash
npx expo start --clear
```

### Still Not Working?
Check `TROUBLESHOOTING.md` for detailed help.

### Missing Assets?
```bash
powershell -ExecutionPolicy Bypass -File create-assets.ps1
```

### Port Already in Use?
```bash
netstat -ano | findstr :8081
taskkill /PID <PID_NUMBER> /F
npm start
```

---

## Quick Reference Card 📋

| Want to... | Run this command |
|------------|------------------|
| Test in browser | `npm run web` |
| Test on iPhone | `npm start` then scan QR |
| Test on Android | `npm run android` |
| Clear cache | `npx expo start --clear` |
| Full reset | Delete `node_modules`, run `npm install` |
| Get help | Read `TROUBLESHOOTING.md` |

---

## Recommended First Steps 🎯

**For you right now on Windows:**

1. **Quick Test**: Run `npm run web` to see app in browser

2. **Best Experience**: Download Expo Go and use `npm start` to scan QR

3. **For Development**: Set up Android Studio if you want Android testing

---

## Need Help? 📞

- Check: `TROUBLESHOOTING.md`
- Check: `TROUBLESHOOTING.md`
- Check: Official Expo docs: https://docs.expo.dev

---

## Success! 🎉

When you see:
```
› Metro waiting on exp://...
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

**You're ready!** Now pick how to view your app!

---

**Start simple:** Just run `npm run web` to see it work! 🚀


