# AIPresenter - AI PPT演讲助手

输入主题自动生成PPT和演讲稿，AI模拟演讲排练。

## 功能特性

- 📊 主题生成PPT - 输入主题AI自动生成完整PPT
- 📝 演讲稿生成 - 自动生成演讲稿和提示
- 🎨 模板选择 - 多种风格模板
- 📥 导出功能 - 支持PPTX/PDF导出

## 快速开始

```bash
# 后端
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# 前端
cd frontend
npm install
npm run dev
```

## 技术栈

- 前端: React + TypeScript
- 后端: Python FastAPI + python-pptx
- 部署: Docker
