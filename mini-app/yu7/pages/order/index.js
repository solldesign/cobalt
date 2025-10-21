const app = getApp();
const constants = require('../../data/constants.js');

Page({
  data: {
    order: null,
    recommended: constants?.RECOMMENDED_CONFIG || null
  },
  onShow() {
    try {
      const order = wx.getStorageSync(app.globalData.storageKeys.RECENT_ORDER) || null;
      this.setData({ order });
    } catch (e) {}
  }
});
