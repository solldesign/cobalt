const app = getApp();

Page({
  data: {
    order: null
  },
  onShow() {
    try {
      const order = wx.getStorageSync(app.globalData.storageKeys.RECENT_ORDER) || null;
      this.setData({ order });
    } catch (e) {}
  }
});
