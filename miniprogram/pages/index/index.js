Page({
  data: {
    days: 1,
    isAdmin: false
  },

  onLoad() {
    const launchDate = wx.getStorageSync('launchDate');
    const today = new Date();

    if (!launchDate) {
      wx.setStorageSync('launchDate', today.toDateString());
    }

    const firstDate = new Date(wx.getStorageSync('launchDate'));
    const diff = Math.floor((today - firstDate) / (1000 * 60 * 60 * 24)) + 1;
    this.setData({ days: diff });

    wx.cloud.callFunction({
      name: 'getOpenId',
      success: res => {
        const openid = res.result.openid;
        wx.setStorageSync('openid', openid);
        if (openid === 'ofKuw7Yc6T9hOWHAkgAR9UyLL9Bw') {
          this.setData({ isAdmin: true });
        }
      },
      fail: err => {
        console.error('获取 openid 失败', err);
      }
    });
  },

  goMenu() {
    wx.redirectTo({
      url: '/pages/menu/menu'
    });
  },

  goHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    });
  },

  goKitchen() {
    wx.navigateTo({
      url: '/pages/kitchen/kitchen'
    });
  }
});