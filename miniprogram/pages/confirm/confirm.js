Page({
  data: {
    selectedDishes: [],
    remark: ""
  },

  onLoad() {
    const selected = wx.getStorageSync('selectedDishes') || [];
    this.setData({ selectedDishes: selected });
  },

  onInput(e) {
    this.setData({ remark: e.detail.value });
  },

  submitOrder() {
    const db = wx.cloud.database();
    const order = {
      dishes: this.data.selectedDishes,
      remark: this.data.remark,
      time: new Date().toLocaleString()
    };
  
    db.collection('orders').add({
      data: order,
      success: res => {
        console.log('提交成功', res);
        wx.removeStorageSync('selectedDishes');
        wx.redirectTo({
          url: '/pages/order-success/order-success'
        });
      },
      fail: err => {
        console.error('提交失败', err);
        wx.showToast({
          title: '提交失败',
          icon: 'error'
        });
      }
    });
  },

  removeDish(e) {
    const index = e.currentTarget.dataset.index;
    const updated = [...this.data.selectedDishes];
    updated.splice(index, 1);
    this.setData({ selectedDishes: updated });
    wx.setStorageSync('selectedDishes', updated);
  }
});
