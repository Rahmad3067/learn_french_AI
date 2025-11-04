# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Issue 1: "ENOENT: no such file or directory, mkdir node:sea"

**Problem**: Windows path issue with colons in Expo cache

**Solution 1**: Clear Expo cache
```bash
npx expo start --clear
```

**Solution 2**: Delete .expo folder and restart
```bash
rmdir /s /q .expo
npx expo start
```

**Solution 3**: Delete node_modules and reinstall
```bash
rmdir /s /q node_modules
npm install
npx expo start --clear
```

---

### Issue 2: Missing Asset Images

**Problem**: App won't start because icon.png, splash.png etc. are missing

**Solution**: Run the asset creation script
```bash
powershell -ExecutionPolicy Bypass -File create-assets.ps1
```

---

### Issue 3: Port 8081 Already in Use

**Problem**: Another process is using the default port

**Solution**: 
```bash
# Find and kill the process
netstat -ano | findstr :8081
taskkill /PID <PID_NUMBER> /F

# Or use Expo's tunnel mode
npx expo start --tunnel
```

---

### Issue 4: Metro Bundler Won't Start

**Problem**: Cache corruption or module issues

**Solution**:
```bash
# Clear all caches
npx expo start --clear
rmdir /s /q .expo
rmdir /s /q node_modules
npm cache clean --force
npm install
npx expo start
```

---

### Issue 5: iOS Simulator Not Opening (Windows)

**Problem**: iOS simulator only works on Mac

**Solutions**:
- Use **Expo Go** app on your iPhone
- Use **Android Emulator** with Android Studio
- Use **Web** browser: `npm run web`

---

### Issue 6: App Crashes Immediately

**Problem**: Missing dependencies or build issues

**Solution**:
```bash
# Reinstall everything
rmdir /s /q node_modules
rmdir /s /q .expo
npm cache clean --force
npm install
npx expo start --clear
```

---

### Issue 7: Can't Connect to Development Server

**Problem**: Firewall or network issues

**Solution**:
- Check Windows Firewall settings
- Make sure phone and computer are on same WiFi
- Use tunnel mode: `npx expo start --tunnel`
- Check antivirus isn't blocking

---

### Issue 8: "Unable to resolve module" Errors

**Problem**: Module not found

**Solution**:
```bash
# Clear and reinstall
rmdir /s /q node_modules
npm install
npx expo start --clear
```

---

### Issue 9: Expo Go App Not Loading

**Problem**: QR code scanned but app won't load

**Solutions**:
- Make sure Expo Go is updated to latest version
- Check both devices on same network
- Try tunnel mode: `npx expo start --tunnel`
- Restart Expo development server

---

### Issue 10: Slow Performance

**Problem**: App runs slowly

**Solutions**:
- Close unnecessary programs
- Clear Expo cache: `npx expo start --clear`
- Restart development server
- Check available RAM/CPU

---

## Recommended Testing Options on Windows

Since you're on **Windows**, iOS Simulator won't work. Here are your best options:

### Option 1: Expo Go on iPhone (Best) ⭐
1. Download Expo Go from App Store
2. Run: `npm start`
3. Scan QR code with Expo Go
4. App loads on your phone

### Option 2: Android Emulator 
1. Install Android Studio
2. Create an Android emulator
3. Run: `npm run android`

### Option 3: Web Browser
1. Run: `npm run web`
2. App opens in browser
3. Some features may be limited

---

## Getting More Help

### Check Logs
```bash
# See full error logs
npx expo start --verbose
```

### Update Expo
```bash
npm install -g expo-cli@latest
```

### Check Versions
```bash
node --version   # Should be 14+
npm --version    # Should be 6+
npx expo --version  # Should be latest
```

### Reset Everything (Nuclear Option)
```bash
# Complete reset
rmdir /s /q node_modules .expo
rmdir /s /q App\.expo (if exists)
npm cache clean --force
npm install
npx expo start --clear
```

---

## Still Not Working?

1. **Check Expo documentation**: https://docs.expo.dev
2. **Check GitHub issues**: https://github.com/expo/expo/issues
3. **Try Discord**: https://chat.expo.dev
4. **Post on Stack Overflow** with error details

---

## Quick Diagnostic Commands

```bash
# Check if everything is installed
npm list expo
npm list react-native
npm list @react-navigation/native

# Check for outdated packages
npm outdated

# Verify installation
npx expo --version
node --version
npm --version

# See what's running on port 8081
netstat -ano | findstr :8081
```

---

## Success Checklist ✅

Make sure you have:
- ✅ Node.js installed (v14+)
- ✅ npm installed
- ✅ All dependencies installed (`npm install`)
- ✅ Assets created (`create-assets.ps1`)
- ✅ No other process on port 8081
- ✅ Firewall allows Expo
- ✅ For iOS: Expo Go app on iPhone
- ✅ For Android: Android Studio installed
- ✅ For Web: No additional requirements

---

**Good luck! 🚀**


