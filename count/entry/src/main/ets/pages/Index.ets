@Entry
@Component
struct Index {
  @State count: number = 0 // 这个变量用来记录当前的数字

  // 点击“+”按钮时调用的函数
  private increase() {
    this.count++ // 让 count 的值加 1
  }

  // 点击“-”按钮时调用的函数
  private decrease() {
    if (this.count > 0) { // 防止数字变成负数
      this.count--
    }
  }

  // 点击“重置”按钮时调用的函数
  private reset() {
    this.count = 0 // 将 count 重置为 0
  }

  build() {
    Column({ space: 20 }) { // 主列，内部组件垂直排列，间距20
      // 1. 显示计数区域
      Text(this.count.toString()) // 显示 count 的值
        .fontSize(60)
        .fontWeight(FontWeight.Bold)
        .fontColor('#409EFF')
        .margin({ top: 50 })

      // 2. 显示按钮的区域
      Row({ space: 30 }) { // 行，内部组件水平排列，间距30
        // “-” 按钮
        Button('-')
          .fontSize(30)
          .width(70)
          .height(70)
          .backgroundColor('#F56C6C')
          .fontColor(Color.White)
          .onClick(() => { // 设置点击事件
            this.decrease()
          })

        // “重置” 按钮
        Button('重置')
          .fontSize(25)
          .width(120)
          .height(70)
          .backgroundColor('#909399')
          .fontColor(Color.White)
          .onClick(() => {
            this.reset()
          })

        // “+” 按钮
        Button('+')
          .fontSize(30)
          .width(70)
          .height(70)
          .backgroundColor('#67C23A')
          .fontColor(Color.White)
          .onClick(() => {
            this.increase()
          })
      }
      .margin({ top: 80 })
    }
    .width('100%') // 宽度撑满屏幕
    .height('100%') // 高度撑满屏幕
    .justifyContent(FlexAlign.Start) // 整体从上开始布局
  }
}