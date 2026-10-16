const { app, BrowserWindow } = require('electron/main');

//ウィンドウの作成
const createWindow = () => {
    const win = new BrowserWindow({
        width: 200,
        height: 100,
        transparent: true, //ウィンドウの背景を透過
        frame: false, //枠のないウィンドウ
        resizable: false, //ウィンドウのリサイズを禁止
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
    })
    // webPreferences でメインプロセスとレンダラープロセスの通信をできるようにセキュリティ下げてる

    //はじめにロードするファイルをindex.htmlに設定
    win.loadFile('index.html');

    //ウィンドウ閉じられた時の挙動
     win.on('closed', () => {
        app.quit();
     })
}

//electronの準備ができた時の挙動。基本、createWindow()を呼び出す
app.whenReady().then(() =>{
    createWindow()

//electronがアクティブになった時
app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})
})

//ウィンドウが全部閉じられた時の挙動
app.on('window-all-closed',() =>{
    if(ProcessingInstruction.platform !== 'drawin'){
        app.quit()
    }
})