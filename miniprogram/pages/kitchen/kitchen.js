Page({
  data: {
    orders: []
  },

  onLoad() {
    const db = wx.cloud.database();
    db.collection('orders').orderBy('time', 'desc').get({
      success: res => {
        this.setData({ orders: res.data });
      },
      fail: err => {
        wx.showToast({ title: '加载失败', icon: 'none' });
        console.error('查询失败', err);
      }
    });
  }
});
