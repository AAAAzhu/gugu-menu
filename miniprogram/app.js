App({
  globalData: {
    selectedDishes: [],
    orderHistory: []
  },

  onLaunch() {
    // ✅ 云开发初始化
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库');
    } else {
      wx.cloud.init({
        env: 'cloud1-4gc97wav06fc5510', // ⚠️ 请替换为你自己的环境ID，如 'canteen-abc123'
        traceUser: true
      });
    }

    // 保留你已有的本地历史订单逻辑
    const history = wx.getStorageSync('orderHistory') || [];
    this.globalData.orderHistory = history;
  }
});
