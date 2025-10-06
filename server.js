import app from './api/index.js';

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`服务器运行在端口 ${port}`);
  console.log(`访问 http://localhost:${port}/api 查看所有数据`);
  console.log(`访问 http://localhost:${port}/api/102094960 查看特定数据`);
});