// pages/index/index.js
const app = getApp()

Page({
  data: {
    bagua: [],
    history: []
  },

  onLoad() {
    // 获取八卦数据
    const bagua = Object.values(app.globalData.bagua || app.bagua)
    this.setData({ bagua })
    
    // 加载历史记录
    this.loadHistory()
  },

  onShow() {
    // 每次显示时刷新历史
    this.loadHistory()
  },

  loadHistory() {
    const history = wx.getStorageSync('divination_history') || []
    this.setData({ history })
  },

  startDivination() {
    // 快速占卜
    const result = app.quickDivine()
    
    // 添加日期
    const now = new Date()
    const dateStr = `${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
    result.date = dateStr
    
    // 保存到历史
    const history = wx.getStorageSync('divination_history') || []
    history.unshift(result)
    if (history.length > 10) history.pop() // 最多保存10条
    wx.setStorageSync('divination_history', history)
    
    // 保存到全局
    app.globalData.divinationResult = result
    
    // 跳转到结果页
    wx.navigateTo({
      url: '/pages/result/result'
    })
  },

  viewResult(e) {
    const index = e.currentTarget.dataset.index
    const history = this.data.history
    if (history[index]) {
      app.globalData.divinationResult = history[index]
      wx.navigateTo({
        url: '/pages/result/result'
      })
    }
  },

  onShareAppMessage() {
    return {
      title: '周易占卜 - 探索你的命运',
      path: '/pages/index/index'
    }
  }
})
