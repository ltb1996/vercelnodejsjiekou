# Vercel Node.js 接口项目

这是一个基于 Node.js 和 Express 的轻量级接口服务，旨在通过 Vercel 平台部署简单的后端 API 接口。

## 项目结构

```
.
├── api/
│   └── index.js      # API 接口入口文件
├── server.js         # 本地开发服务器文件
├── package.json      # 项目配置文件
└── vercel.json       # Vercel 配置文件
```

## 接口说明

### 获取所有数据
- **URL**: `/api`
- **方法**: GET
- **描述**: 返回包含游戏信息的数组

### 根据 gkey 获取特定数据
- **URL**: `/api/:gkey`
- **方法**: GET
- **描述**: 根据 gkey 参数返回指定的游戏信息

## 本地开发

1. 安装依赖:
   ```
   npm install
   ```

2. 启动服务:
   ```
   npm start
   ```

3. 访问接口:
   - http://localhost:3000/api (获取所有数据)
   - http://localhost:3000/api/102094960 (根据 gkey 获取特定数据)

## 部署到 Vercel

只需将代码推送到 GitHub 仓库，然后在 Vercel 上连接该仓库即可自动部署。

也可以使用 Vercel CLI 进行手动部署:
```
vercel --prod
```