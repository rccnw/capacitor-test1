# CapTest1 - Simple Capacitor Demo

A minimal Capacitor app demonstrating cross-platform capabilities with just a landing page.

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your system
- Capacitor CLI (already included as dependency)

### Running the Web Version
```bash
# Install dependencies
npm install

# Start development server
npm run serve
```

Your app will be available at: http://localhost:3000

### Features
- ✅ Simple, responsive landing page
- 🎨 Modern CSS with gradients and animations
- 📱 Mobile-ready responsive design
- 🔧 Capacitor integration with platform detection
- 🌐 Works in web browsers

### Project Structure
```
├── capacitor.config.json   # Capacitor configuration
├── package.json            # Node.js dependencies and scripts
└── www/                    # Web assets
    ├── index.html          # Main HTML file
    ├── styles.css          # Styling
    └── main.js            # JavaScript logic
```

### Adding Mobile Platforms

When you're ready to test on mobile devices:

```bash
# Add iOS platform (requires macOS with Xcode for building)
npm run add:ios

# Add Android platform
npm run add:android

# Sync changes to native platforms
npm run sync

# Sync to specific platform
npm run sync:ios
npm run sync:android

# Open in native IDEs (requires macOS for iOS)
npm run open:ios       # Opens Xcode project
npm run open:android   # Opens Android Studio project
```

**Note**: You've already added both iOS and Android platforms! ✅

### Available Scripts
- `npm run serve` - Start development web server
- `npm run dev` - Alias for serve
- `npm run add:ios` - Add iOS platform  
- `npm run add:android` - Add Android platform  
- `npm run sync` - Sync web code to all native platforms
- `npm run sync:ios` - Sync to iOS only
- `npm run sync:android` - Sync to Android only
- `npm run open:ios` - Open Xcode project (macOS only)
- `npm run open:android` - Open Android Studio project

## 📱 Next Steps

### For iOS Development (macOS required):
1. **Install Prerequisites**:
   ```bash
   # Install CocoaPods (if not installed)
   sudo gem install cocoapods
   
   # Install iOS dependencies
   cd ios && pod install && cd ..
   ```

2. **Open in Xcode**:
   ```bash
   npm run open:ios
   # or manually: open ios/App/App.xcworkspace
   ```

### For Android Development (Windows/macOS/Linux):
1. **Install Prerequisites**:
   - Install [Android Studio](https://developer.android.com/studio)
   - Install Android SDK (usually done through Android Studio)
   - Set up Android SDK environment variables

2. **Open in Android Studio**:
   ```bash
   npm run open:android
   # or manually: Open android/ folder in Android Studio
   ```

3. **Run on Android**:
   - Use Android Studio to run on emulator or connected device
   - Enable Developer Options & USB Debugging on physical devices

When you're ready to test on mobile devices:

1. **Test Web Version**: Visit http://localhost:3000 to see your app
2. **Add Mobile Platforms**: Use the add scripts when ready
3. **Customize**: Modify the HTML, CSS, and JS files as needed
4. **Build**: Use Xcode (iOS) or Android Studio (Android) to build for devices

## 📋 App Configuration

- **App ID**: com.test.capacitortest
- **App Name**: CapTest1
- **Web Directory**: www/

Happy coding! 🎉