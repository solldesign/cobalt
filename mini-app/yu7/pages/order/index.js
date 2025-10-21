const app = getApp();
const constants = require('../../data/constants.js');

Page({
  data: {
    order: null,
    recommended: (constants && constants.RECOMMENDED_CONFIG) || null,
    selection: null
  },
  onLoad(options) {
    const model = (options && options.model) || '';
    const trim = (options && options.trim) || '';
    const opts = options && options.opts ? String(options.opts).split(',').filter(Boolean) : [];
    if (model || trim || opts.length) {
      this.setData({ selection: { model, trim, opts } });
    }
  },
  onShow() {
    try {
      const order = wx.getStorageSync(app.globalData.storageKeys.RECENT_ORDER) || null;
      this.setData({ order });
    } catch (e) {}
  }
});
