const express = require('express');
const path = require('path');
const app = express();
const heroes = ['關羽', '張飛', '趙雲', '馬超', '黃忠'];

// 1. 設定樣板引擎，'view engine' 這個字串是固定的設定名稱
app.set('view engine', 'ejs');

// 2. 設定樣板存放路徑（使用絕對路徑）
app.set('views', path.resolve(__dirname, './views'));

// 定義路由
app.get('/hero', (req, res) => {
    // 3. 呼叫渲染方法並傳入資料物件
    res.render('sanguo', {heroes:heroes
    });
});

app.listen(3000, () => {
    console.log('伺服器運作中：http://localhost:3000/hero');
});