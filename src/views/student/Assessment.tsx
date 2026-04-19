import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  ArrowRight, 
  CheckCircle, 
  Star, 
  FileText,
  BarChart3,
  Dna
} from 'lucide-react';
import { cn } from '../../lib/utils';

type Step = 'intro' | 'testing' | 'loading' | 'results';

export function Assessment() {
  const [step, setStep] = useState<Step>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const totalQuestions = 60; // As per PRD (demonstrating 10 tasks UI but logic for 60)

  const riasecData = [
    { subject: 'R (实际型)', A: 85, fullMark: 100 },
    { subject: 'I (研究型)', A: 45, fullMark: 100 },
    { subject: 'A (艺术型)', A: 90, fullMark: 100 },
    { subject: 'S (社会型)', A: 65, fullMark: 100 },
    { subject: 'E (企业型)', A: 30, fullMark: 100 },
    { subject: 'C (常规型)', A: 20, fullMark: 100 },
  ];

  const handleStart = () => setStep('testing');

  const handleNext = () => {
    if (currentQuestion < 10) { // For demo we only do 10
      setCurrentQuestion(prev => prev + 1);
    } else {
      setStep('loading');
      setTimeout(() => setStep('results'), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex-1 flex flex-col items-center justify-center text-center space-y-8 p-12 bg-white rounded-xl border border-slate-200 shadow-sm"
          >
            <div className="w-20 h-20 bg-primary-main/5 rounded-2xl flex items-center justify-center text-primary-main border border-primary-main/10">
              <Dna size={40} />
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-bold text-text-main">霍兰德职业兴趣测评专业版</h1>
              <p className="text-slate-500 max-w-lg mx-auto text-sm">
                基于经典的 RIASEC 模型，通过 60 道情境选择题，精准定位你的职业兴趣领域，辅助匹配最佳职业路径。
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                <Clock className="text-primary-main" size={18} />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">预计时长</p>
                  <p className="text-sm font-bold text-text-main">10-15 分钟</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                <FileText className="text-primary-main" size={18} />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">题目数量</p>
                  <p className="text-sm font-bold text-text-main">10 题 (演示版)</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleStart}
              className="px-10 py-3 bg-primary-main hover:bg-blue-700 text-white rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm"
            >
              开始测评
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}

        {step === 'testing' && (
          <motion.div 
            key="testing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col space-y-12"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-primary-main tracking-widest uppercase mb-1"> RIASEC ASSESSMENT </p>
                <h2 className="text-xl font-bold text-text-main">题目 {currentQuestion} / 10</h2>
              </div>
              <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div 
                  className="h-full bg-primary-main transition-all duration-500" 
                  style={{ width: `${(currentQuestion / 10) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex-1 bg-white p-12 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-text-main mb-12 text-center leading-relaxed max-w-2xl mx-auto">
                {currentQuestion === 1 ? '你是否喜欢拆卸和修理各种家用电器或机械设备？' : 
                 currentQuestion === 2 ? '在处理问题时，你是否倾向于通过逻辑分析而非情感直觉？' :
                 '相比于具体的操作，你是否更喜欢进行艺术创作或抽象表达？'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-xl mx-auto w-full">
                {['非常不喜欢', '较不喜欢', '一般', '较喜欢', '非常喜欢'].map((option, i) => (
                  <button
                    key={i}
                    onClick={handleNext}
                    className="p-4 text-left rounded-lg border border-slate-200 hover:border-primary-main hover:bg-slate-50 transition-all group font-medium text-slate-600 text-sm"
                  >
                    <span className="w-7 h-7 rounded-md bg-slate-100 group-hover:bg-primary-main group-hover:text-white inline-flex items-center justify-center mr-3 transition-colors text-xs">
                      {i + 1}
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'loading' && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col items-center justify-center space-y-8"
          >
            <div className="relative">
              <div className="w-32 h-32 border-4 border-blue-100 rounded-full animate-spin border-t-blue-600" />
              <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                <Brain size={40} className="animate-pulse" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-slate-900">AI 正在生成深度报告...</h2>
              <p className="text-slate-400">基于你的 60 个维度回答，正在进行职业兴趣聚类分析</p>
            </div>
          </motion.div>
        )}

        {step === 'results' && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-8"
          >
            <div className="lg:col-span-3 bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-2 text-text-main">
                <BarChart3 className="text-primary-main" size={20} />
                测评结果：RAS 型 (艺术/实际/社会)
              </h2>
              
              <div className="flex-1 min-h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riasecData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                    <Radar
                      name="Career Interest"
                      dataKey="A"
                      stroke="#0066FF"
                      fill="#0066FF"
                      fillOpacity={0.4}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-8 p-5 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="text-sm font-bold text-text-main mb-2">主导类型解读</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  你是一位极具创造力的实践者。在艺术感官敏锐的同时，又具备很强的动手解决问题的能力。这种跨界的综合特质让你在设计、工程美学等领域极具竞争力。
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm">
                <h3 className="text-sm font-bold flex items-center gap-2 mb-6 text-text-main">
                  <Star className="text-yellow-500" size={18} />
                  高匹配职业方向
                </h3>
                <div className="space-y-3">
                  {[
                    { title: '平面设计师', match: '98%' },
                    { title: '人工智能产品经理', match: '94%' },
                    { title: '多媒体艺术家', match: '89%' },
                  ].map((job) => (
                    <div key={job.title} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-primary-main/30 transition-all cursor-pointer group">
                      <p className="text-sm font-bold text-text-main">{job.title}</p>
                      <span className="text-xs font-bold text-primary-main">{job.match}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-3 bg-primary-main text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
                  下载完整 PDF 报告
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold mb-4 text-text-main">下一步建议</h4>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3.5 rounded-lg border border-slate-100 hover:bg-slate-50 text-xs font-bold transition-all text-text-main">
                    预约生涯导师咨询
                    <ArrowRight size={14} />
                  </button>
                  <button className="w-full flex items-center justify-between p-3.5 rounded-lg border border-slate-100 hover:bg-slate-50 text-xs font-bold transition-all text-text-main">
                    开始 AI 面试训练
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Clock = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
