# 本仓库是 `https://xhdndmm.net/` 的源代码仓库

使用 [Next.js](https://nextjs.org/)（App Router + TypeScript）编写的个人主页。

## 本地开发

需要 Node.js 20.9 或更高版本。

```bash
npm install
npm run dev
```

打开 <http://localhost:3000> 预览。

```bash
npm run build   # 生产构建
npm run start   # 启动生产服务
```

## 项目结构

```
web
├── app
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── copy-value.tsx
│   ├── icons.tsx
│   ├── nav.tsx
│   └── runtime-counter.tsx
├── public
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── LICENSE
├── LICENSE-CODE
├── README.md
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 协议

### 内容部分

本仓库中的**内容部分**：

- `app/page.tsx` 中的文字内容
- `app/layout.tsx` 中的站点元数据
- `public/sitemap.xml`
- `public/robots.txt`
- `public/favicon.ico`

均采用 [CC BY 4.0](./LICENSE) 协议进行许可。  
使用上述内容时，需遵守 CC BY 4.0 的署名、标明修改及附带许可证链接等要求。

### 代码部分

除上述内容外，本仓库中的**其余所有文件**均采用  
[MIT](./LICENSE-CODE) 协议进行许可。

### 使用说明

如果你希望将本仓库的代码用于你自己的个人主页，  
请在使用前**删除所有受 CC BY 4.0 许可的内容文件或内容部分**，  
并自行替换为你的原创内容。
