const app = getApp();

Page({
  onSetRecent() {
    try {
      wx.setStorageSync(app.globalData.storageKeys.RECENT_STORE, {
        name: 'YU7 总店',
        city: '上海'
      });
      wx.showToast({ title: '已设为常用', icon: 'success' });
    } catch (e) {}
  }
});
