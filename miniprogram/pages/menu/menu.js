const data = require("../../utils/data.js");

Page({
  data: {
    categories: data.categories,
    dishes: data.dishes,
    selectedCategory: data.categories[0],
    filteredDishes: [],
    showSpicyPicker: false,
    selectedDish: {},
    selectedSpicy: "不辣",
    spicyLevels: ["不辣", "微辣", "中辣", "重辣"],
    selectedDishes: []
  },

  onLoad() {
    this.filterDishes();
  },
  

  selectCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ selectedCategory: category }, this.filterDishes);
  },

  filterDishes() {
    const filtered = this.data.dishes.filter(d => d.category === this.data.selectedCategory);
    this.setData({ filteredDishes: filtered });
  },

  openSpicyPicker(e) {
    const dish = e.currentTarget.dataset.dish;
    if (!dish.hasSpicy) {
      const added = { ...dish, spicy: '无' };
      const selected = [...this.data.selectedDishes, added];
      this.setData({ selectedDishes: selected });
      wx.setStorageSync('selectedDishes', selected);
      wx.showToast({ title: '已加入菜单', icon: 'success' });
    } else {
      this.setData({ showSpicyPicker: true, selectedDish: dish, selectedSpicy: "不辣" });
    }
  },

  onSpicyChange(e) {
    const index = e.detail.value;
    this.setData({ selectedSpicy: this.data.spicyLevels[index] });
  },

  closePopup() {
    this.setData({ showSpicyPicker: false });
  },

  addDish() {
    const dish = { ...this.data.selectedDish, spicy: this.data.selectedSpicy };
    const selected = [...this.data.selectedDishes, dish];
    this.setData({ selectedDishes: selected, showSpicyPicker: false });
    wx.setStorageSync('selectedDishes', selected);
    wx.showToast({ title: "已加入菜单", icon: "success" });
  },

  goConfirm() {
    wx.navigateTo({ url: '/pages/confirm/confirm' });
  }
});