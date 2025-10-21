const app = getApp();
const data = require('../../data/constants.js');

Page({
  data: {
    stores: []
  },

  onLoad() {
    try {
      const list = (data && data.stores && data.stores.stores) || [];
      this.setData({ stores: list });
    } catch (e) {}
  },

  onSetRecent(e) {
    const id = e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id;
    const store = (this.data.stores || []).find((s) => s.id === id) || (this.data.stores || [])[0] || null;
    try {
      if (store) {
        wx.setStorageSync(app.globalData.storageKeys.RECENT_STORE, store);
        wx.showToast({ title: '已设为常用', icon: 'success' });
      }
    } catch (e) {}
  }
});
