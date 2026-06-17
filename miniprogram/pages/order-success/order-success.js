Page({
  goHome() {
    wx.reLaunch({ url: '/pages/index/index' });
  },
  goHistory() {
    wx.redirectTo({ url: '/pages/history/history' });
  }
});