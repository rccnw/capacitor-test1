// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    
    // Add some debug info to help understand the environment
    console.log('=== Environment Debug Info ===');
    console.log('User Agent:', navigator.userAgent);
    console.log('Location protocol:', window.location.protocol);
    console.log('Location href:', window.location.href);
    console.log('Capacitor available:', !!window.Capacitor);
    console.log('===============================');
});

function initializeApp() {
    // Display platform information
    displayPlatformInfo();
    
    // Log that the app has started
    console.log('🚀 Capacitor app initialized successfully!');
    
    // Add a simple interaction to prove JavaScript is working
    addInteractions();
}

function displayPlatformInfo() {
    const platformElement = document.getElementById('platform');
    
    if (platformElement) {
        try {
            // Check if Capacitor is available (it will be in native apps)
            if (window.Capacitor) {
                const platform = window.Capacitor.getPlatform();
                const isNative = window.Capacitor.isNativePlatform();
                platformElement.textContent = `${platform} ${isNative ? '(Native)' : '(Web)'}`;
                console.log(`Platform: ${platform}`);
                console.log(`Is Native: ${isNative}`);
                console.log('Capacitor is available!');
            } else {
                // Fallback for web - detect platform from user agent and environment
                const platform = detectPlatform();
                platformElement.textContent = `${platform}`;
                console.log(`Platform: ${platform} (detected from environment)`);
                console.log('Capacitor not available, using fallback detection');
            }
            
            platformElement.classList.remove('loading');
        } catch (error) {
            console.error('Error detecting platform:', error);
            const platform = detectPlatform();
            platformElement.textContent = `${platform} (fallback)`;
            platformElement.classList.remove('loading');
        }
    }
}

function detectPlatform() {
    const userAgent = navigator.userAgent.toLowerCase();
    
    // Check if we're in a Capacitor webview by looking for specific indicators
    if (window.location.protocol === 'capacitor:' || 
        window.location.protocol === 'ionic:' ||
        userAgent.includes('capacitor') ||
        document.location.href.indexOf('capacitor://') === 0) {
        
        if (userAgent.includes('android')) {
            return 'android (Native)';
        } else if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
            return 'ios (Native)';
        } else {
            return 'mobile (Native)';
        }
    }
    
    // Check for mobile webview indicators
    if (userAgent.includes('wv') && userAgent.includes('android')) {
        return 'android (Native WebView)';
    }
    
    // Standard web browser detection
    if (userAgent.includes('android')) {
        return 'android (Web Browser)';
    } else if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
        return 'ios (Web Browser)';
    } else if (userAgent.includes('mac')) {
        return 'web (macOS)';
    } else if (userAgent.includes('win')) {
        return 'web (Windows)';
    } else if (userAgent.includes('linux')) {
        return 'web (Linux)';
    } else {
        return 'web';
    }
}

function addInteractions() {
    // Add click listener to the main heading for a simple interaction
    const heading = document.querySelector('.hero h1');
    if (heading) {
        let clickCount = 0;
        heading.addEventListener('click', () => {
            clickCount++;
            console.log(`Heading clicked ${clickCount} times`);
            
            // Add a subtle visual feedback
            heading.style.transform = 'scale(1.05)';
            setTimeout(() => {
                heading.style.transform = 'scale(1)';
            }, 150);
        });
        
        // Make it look clickable
        heading.style.cursor = 'pointer';
        heading.style.transition = 'transform 0.15s ease';
    }
}