const app = getApp();

Page({
  data: {
    submitting: false,
    selection: { model: '', trim: '', opts: [] }
  },

  onLoad(options) {
    const model = (options && options.model) || '';
    const trim = (options && options.trim) || '';
    const opts = options && options.opts ? String(options.opts).split(',').filter(Boolean) : [];
    this.setData({ selection: { model, trim, opts } });
  },

  onConfirm() {
    if (this.data.submitting) return;
    this.setData({ submitting: true });

    // Simulate local confirmation without remote calls
    setTimeout(() => {
      try {
        wx.setStorageSync(app.globalData.storageKeys.RECENT_ORDER, {
          id: Date.now(),
          status: 'confirmed',
          selection: this.data.selection || null
        });
      } catch (e) {}

      wx.showToast({ title: '预约成功', icon: 'success' });
      this.setData({ submitting: false });
      // Return to Home for now
      wx.navigateBack({ delta: 1, fail: () => wx.redirectTo({ url: '/pages/index/index' }) });
    }, 400);
  }
});
