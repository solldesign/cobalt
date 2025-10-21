const app = getApp();

Page({
  data: {
    brand: app?.globalData?.brand || { name: 'YU7' }
  },

  onLoad() {
    // Example: read preferences if needed (no remote calls)
    try {
      const prefs = wx.getStorageSync(app.globalData.storageKeys.PREFS);
      this.setData({ prefs });
    } catch (e) {}
  }
});
