Page({
  data: {
    orderHistory: []
  },

  onLoad() {
    const history = wx.getStorageSync('orderHistory') || [];
    this.setData({ orderHistory: history });
  }
});
