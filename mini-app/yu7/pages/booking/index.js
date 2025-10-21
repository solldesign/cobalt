const app = getApp();

Page({
  data: {
    submitting: false
  },

  onConfirm() {
    if (this.data.submitting) return;
    this.setData({ submitting: true });

    // Simulate local confirmation without remote calls
    setTimeout(() => {
      try {
        wx.setStorageSync(app.globalData.storageKeys.RECENT_ORDER, {
          id: Date.now(),
          status: 'confirmed'
        });
      } catch (e) {}

      wx.showToast({ title: '预约成功', icon: 'success' });
      this.setData({ submitting: false });
      // Return to Home for now
      wx.navigateBack({ delta: 1, fail: () => wx.redirectTo({ url: '/pages/home/index' }) });
    }, 400);
  }
});
