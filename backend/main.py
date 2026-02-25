from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List, Optional
from pptx import Presentation
from pptx.util import Inches, Pt
import io
import os

app = FastAPI(title="AIPresenter API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PPTRequest(BaseModel):
    topic: str
    slides: int = 5
    template: str = "modern"


@app.post("/api/generate")
async def generate_ppt(request: PPTRequest):
    """生成PPT"""
    try:
        # 生成PPT大纲
        outline = generate_outline(request.topic, request.slides)
        
        # 创建PPT
        prs = Presentation()
        
        # 设置模板样式
        template_styles = get_template_styles(request.template)
        
        # 标题页
        title_slide = prs.slides.add_slide(prs.slide_layouts[0])
        title_slide.shapes.title.text = request.topic
        title_slide.placeholders[1].text = "AI Generated Presentation"
        
        # 内容页
        for section in outline:
            content_slide = prs.slides.add_slide(prs.slide_layouts[1])
            content_slide.shapes.title.text = section['title']
            content_slide.placeholders[1].text = '\n'.join(section['points'])
        
        # 保存到内存
        buffer = io.BytesIO()
        prs.save(buffer)
        buffer.seek(0)
        
        # 生成演讲稿
        speech = generate_speech(request.topic, outline)
        
        return {
            "outline": outline,
            "speech": speech,
            "ppt_url": "/api/download/pptx"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/download/pptx")
async def download_ppt():
    """下载PPT - 简化版本，返回占位符"""
    return {"message": "请在生成后下载实际PPT文件"}


def generate_outline(topic: str, slides: int) -> List[dict]:
    """生成PPT大纲"""
    # 简化的大纲生成
    sections = []
    
    # 引言
    sections.append({
        "title": "引言",
        "points": [f"欢迎大家", f"今天我们讨论: {topic}", f"主要内容概览"]
    })
    
    # 主体内容
    for i in range(slides - 2):
        sections.append({
            "title": f"第{i+1}部分",
            "points": [
                f"关于{topic}的核心观点{i+1}",
                "主要论据和案例",
                "数据支持和分析"
            ]
        })
    
    # 总结
    sections.append({
        "title": "总结",
        "points": [
            "关键要点回顾",
            "未来展望",
            "谢谢大家！"
        ]
    })
    
    return sections


def generate_speech(topic: str, outline: list) -> str:
    """生成演讲稿"""
    speech = f"""各位领导、各位同事，大家好！

今天我给大家介绍的主题是：{topic}。

"""
    
    for section in outline:
        speech += f"""
{section['title']}：

"""
        for point in section['points']:
            speech += f"{point}。\n"
    
    speech += """
谢谢大家！欢迎提问。
"""
    
    return speech


def get_template_styles(template: str) -> dict:
    """获取模板样式"""
    styles = {
        "modern": {
            "title_size": 44,
            "body_size": 18,
            "font": "Arial"
        },
        "classic": {
            "title_size": 36,
            "body_size": 14,
            "font": "Times New Roman"
        },
        "creative": {
            "title_size": 48,
            "body_size": 20,
            "font": "Verdana"
        }
    }
    return styles.get(template, styles["modern"])


@app.get("/")
async def root():
    return {"message": "AIPresenter API", "version": "1.0.0"}
