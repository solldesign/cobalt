const app = getApp();
const constants = require('../../data/constants.js');

Page({
  data: {
    brand: (app && app.globalData && app.globalData.brand) || { name: 'YU7' },
    overview: (constants && constants.overview) || null,
    recommended: (constants && constants.RECOMMENDED_CONFIG) || null
  },

  onLoad() {
    // Example: read preferences if needed (no remote calls)
    try {
      const prefs = wx.getStorageSync(app.globalData.storageKeys.PREFS);
      this.setData({ prefs });
    } catch (e) {}
  }
});
