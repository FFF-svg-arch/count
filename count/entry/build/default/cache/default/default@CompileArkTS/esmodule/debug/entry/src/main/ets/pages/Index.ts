if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    count?: number;
}
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__count = new ObservedPropertySimplePU(0 // 这个变量用来记录当前的数字
        // 点击“+”按钮时调用的函数
        , this, "count");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.count !== undefined) {
            this.count = params.count;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__count.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__count.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __count: ObservedPropertySimplePU<number>; // 这个变量用来记录当前的数字
    get count() {
        return this.__count.get();
    }
    set count(newValue: number) {
        this.__count.set(newValue);
    }
    // 点击“+”按钮时调用的函数
    private increase() {
        this.count++; // 让 count 的值加 1
    }
    // 点击“-”按钮时调用的函数
    private decrease() {
        if (this.count > 0) { // 防止数字变成负数
            this.count--;
        }
    }
    // 点击“重置”按钮时调用的函数
    private reset() {
        this.count = 0; // 将 count 重置为 0
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 20 });
            Column.width('100%');
            Column.height('100%');
            Column.justifyContent(FlexAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 1. 显示计数区域
            Text.create(this.count.toString());
            // 1. 显示计数区域
            Text.fontSize(60);
            // 1. 显示计数区域
            Text.fontWeight(FontWeight.Bold);
            // 1. 显示计数区域
            Text.fontColor('#409EFF');
            // 1. 显示计数区域
            Text.margin({ top: 50 });
        }, Text);
        // 1. 显示计数区域
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 2. 显示按钮的区域
            Row.create({ space: 30 });
            // 2. 显示按钮的区域
            Row.margin({ top: 80 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // “-” 按钮
            Button.createWithLabel('-');
            // “-” 按钮
            Button.fontSize(30);
            // “-” 按钮
            Button.width(70);
            // “-” 按钮
            Button.height(70);
            // “-” 按钮
            Button.backgroundColor('#F56C6C');
            // “-” 按钮
            Button.fontColor(Color.White);
            // “-” 按钮
            Button.onClick(() => {
                this.decrease();
            });
        }, Button);
        // “-” 按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // “重置” 按钮
            Button.createWithLabel('重置');
            // “重置” 按钮
            Button.fontSize(25);
            // “重置” 按钮
            Button.width(120);
            // “重置” 按钮
            Button.height(70);
            // “重置” 按钮
            Button.backgroundColor('#909399');
            // “重置” 按钮
            Button.fontColor(Color.White);
            // “重置” 按钮
            Button.onClick(() => {
                this.reset();
            });
        }, Button);
        // “重置” 按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // “+” 按钮
            Button.createWithLabel('+');
            // “+” 按钮
            Button.fontSize(30);
            // “+” 按钮
            Button.width(70);
            // “+” 按钮
            Button.height(70);
            // “+” 按钮
            Button.backgroundColor('#67C23A');
            // “+” 按钮
            Button.fontColor(Color.White);
            // “+” 按钮
            Button.onClick(() => {
                this.increase();
            });
        }, Button);
        // “+” 按钮
        Button.pop();
        // 2. 显示按钮的区域
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "Index";
    }
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "com.example.count", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false" });
