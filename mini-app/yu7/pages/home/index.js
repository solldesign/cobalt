const app = getApp();
const constants = require('../../data/constants.js');

Page({
  data: {
    brand: app?.globalData?.brand || { name: 'YU7' },
    overview: constants?.overview || null,
    recommended: constants?.RECOMMENDED_CONFIG || null
  },

  onLoad() {
    // Example: read preferences if needed (no remote calls)
    try {
      const prefs = wx.getStorageSync(app.globalData.storageKeys.PREFS);
      this.setData({ prefs });
    } catch (e) {}
  }
});
