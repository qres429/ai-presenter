import { useState } from 'react'
import axios from 'axios'

interface Section {
  title: string
  points: string[]
}

function App() {
  const [topic, setTopic] = useState('')
  const [slides, setSlides] = useState(5)
  const [template, setTemplate] = useState('modern')
  const [isGenerating, setIsGenerating] = useState(false)
  const [outline, setOutline] = useState<Section[]>([])
  const [speech, setSpeech] = useState('')
  const [activeView, setActiveView] = useState<'outline' | 'speech'>('outline')

  const handleGenerate = async () => {
    if (!topic.trim()) return
    
    setIsGenerating(true)
    try {
      const response = await axios.post('http://localhost:8000/api/generate', {
        topic,
        slides,
        template
      })
      setOutline(response.data.outline || [])
      setSpeech(response.data.speech || '')
    } catch (error) {
      console.error('Generate error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">📊 AIPresenter</h1>
          <p className="mt-2 opacity-90">AI PPT演讲助手 - 输入主题生成PPT和演讲稿</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* 输入表单 */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                演讲主题
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例如：人工智能的未来发展"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  幻灯片数量
                </label>
                <select
                  value={slides}
                  onChange={(e) => setSlides(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  {[5, 7, 10, 15, 20].map(n => (
                    <option key={n} value={n}>{n}页</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  模板风格
                </label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  <option value="modern">现代简约</option>
                  <option value="classic">经典正式</option>
                  <option value="creative">创意活泼</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 text-white font-medium rounded-lg transition-all"
            >
              {isGenerating ? '🎨 生成中...' : '✨ 生成PPT'}
            </button>
          </div>
        </div>

        {/* 结果展示 */}
        {outline.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setActiveView('outline')}
                className={`px-4 py-2 rounded-lg ${
                  activeView === 'outline'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                📑 大纲
              </button>
              <button
                onClick={() => setActiveView('speech')}
                className={`px-4 py-2 rounded-lg ${
                  activeView === 'speech'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                🎤 演讲稿
              </button>
            </div>

            {activeView === 'outline' ? (
              <div className="space-y-4">
                {outline.map((section, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-medium text-gray-800">{section.title}</h3>
                    <ul className="mt-2 space-y-1">
                      {section.points.map((point, i) => (
                        <li key={i} className="text-gray-600 text-sm">• {point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg">
                <pre className="whitespace-pre-wrap text-gray-700 text-sm font-serif">
                  {speech}
                </pre>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
