// XIBOMI YU7 • WeChat Mini Program
// App bootstrap: provides global configuration and local storage initialization only.
// Routing/CTA flow (see README for details):
//  Home (/pages/home/index)
//   - Book Now → /pages/booking/index
//   - My Orders → /pages/order/index
//   - Find Stores → /pages/stores/index
//  Booking (/pages/booking/index)
//   - Confirm Booking → (placeholder: navigateBack or switch to Home)
//  Order (/pages/order/index)
//   - Back to Home
//  Stores (/pages/stores/index)
//   - Back to Home

App({
  onLaunch() {
    const STORAGE_KEYS = {
      PREFS: 'YU7_PREFS',
      RECENT_STORE: 'YU7_RECENT_STORE',
      RECENT_ORDER: 'YU7_RECENT_ORDER'
    };

    // Initialize default preferences in local storage (no remote calls)
    try {
      const prefs = wx.getStorageSync(STORAGE_KEYS.PREFS);
      if (!prefs || typeof prefs !== 'object') {
        const defaultPrefs = {
          theme: 'dark',
          language: 'zh-CN',
          haptics: true,
          allowNotifications: false
        };
        wx.setStorageSync(STORAGE_KEYS.PREFS, defaultPrefs);
      }
    } catch (e) {
      // Swallow storage errors to avoid blocking app boot
    }

    this.globalData = {
      brand: {
        name: 'XIBOMI YU7',
        short: 'YU7'
      },
      theme: 'dark',
      storageKeys: STORAGE_KEYS,
      tokens: {
        colors: {
          bg: '#0B0D0F',
          surface: '#111418',
          elevated: '#171A1F',
          border: '#242A31',
          text: '#E5E7EB',
          textSecondary: '#A1A7AE',
          muted: '#6B7280',
          primary: '#22C55E',
          primary600: '#16A34A',
          accent: '#06B6D4',
          warning: '#F59E0B',
          danger: '#EF4444',
          success: '#22C55E'
        }
      }
    };
  },

  globalData: {
    // Populated in onLaunch
  }
});
