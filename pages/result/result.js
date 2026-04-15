// pages/result/result.js
const app = getApp()

Page({
  data: {
    result: null
  },

  onLoad() {
    this.loadResult()
  },

  loadResult() {
    const result = app.globalData.divinationResult
    
    if (!result) {
      wx.redirectTo({
        url: '/pages/index/index'
      })
      return
    }

    this.setData({ result })
  },

  divineAgain() {
    // 再次占卜
    const result = app.quickDivine()
    
    // 添加日期
    const now = new Date()
    const dateStr = `${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
    result.date = dateStr
    
    // 保存到历史
    const history = wx.getStorageSync('divination_history') || []
    history.unshift(result)
    if (history.length > 10) history.pop()
    wx.setStorageSync('divination_history', history)
    
    // 更新全局数据
    app.globalData.divinationResult = result
    
    // 刷新页面
    this.setData({ result })
    
    wx.showToast({
      title: '占卜完成',
      icon: 'success'
    })
  },

  onShareAppMessage() {
    const { result } = this.data
    return {
      title: `周易占卜：${result.hexagram.name}卦 - ${result.hexagram.judegment}`,
      path: '/pages/index/index'
    }
  }
})
