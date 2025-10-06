import express from "express";

const app = express();

// 您提供的数组数据
const results = [
  {
    "gkey": "102094960",
    "qcmsint1": "0",
    "w64": -1,
    "gtype": "3",
    "title": "双人游戏大全",
    "url": "http://360game.360.cn/flash/102094960.html",
    "gdata": "{\"type\":\"flashgame\",\"appid\":\"102094960\"}",
    "name": "双人游戏大全",
    "img": "//p0.qhimg.com/d/appstorage/74fcbb1da492f34b5ba49d99549afba0.png"
  },
  {
    "gkey": "102144745",
    "qcmsint1": "0",
    "w64": -1,
    "gtype": "3",
    "title": "餐厅游戏大全",
    "url": "http://360game.360.cn/flash/102144745.html",
    "gdata": "{\"type\":\"flashgame\",\"appid\":\"102144745\"}",
    "name": "餐厅游戏大全",
    "img": "//p2.qhimg.com/t01c4a2f17a198def57.png"
  },
  {
    "gkey": "102144642",
    "qcmsint1": "0",
    "w64": -1,
    "gtype": "3",
    "title": "火柴人游戏合集",
    "url": "http://360game.360.cn/flash/102144642.html",
    "gdata": "{\"type\":\"flashgame\",\"appid\":\"102144642\"}",
    "name": "火柴人游戏合集",
    "img": "//p1.qhimg.com/t0147f6ec029fefe8d7.png"
  }
];

// 获取所有数据
app.get("/api", (req, res) => {
  res.json({ results });
});

// 根据 gkey 获取特定数据
app.get("/api/:gkey", (req, res) => {
  const { gkey } = req.params;
  const item = results.find(result => result.gkey === gkey);
  
  if (item) {
    res.json({ result: item });
  } else {
    res.status(404).json({ error: "未找到指定的数据" });
  }
});

// 仅在直接运行此文件时启动服务器
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`服务器运行在端口 ${port}`);
    console.log(`访问 http://localhost:${port}/api 查看所有数据`);
    console.log(`访问 http://localhost:${port}/api/102094960 查看特定数据`);
  });
}

export default app;