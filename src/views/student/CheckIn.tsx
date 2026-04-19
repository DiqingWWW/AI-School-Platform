import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Signature, 
  CheckCircle2, 
  X, 
  RotateCcw,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';

export function CheckIn() {
  const [showSignature, setShowSignature] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleStartSign = () => setShowSignature(true);
  
  const handleSignComplete = () => {
    setIsSigned(true);
    setShowSignature(false);
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.beginPath();
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">数字化打卡与任务确认</h1>
          <p className="text-slate-500">查看今日待签字任务，并完成电子签名确认。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Task Detail */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 tracking-tight">职业生涯规划行动承诺书</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Document ID: CP-2026-0418-01</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 flex items-center gap-2">
              <Clock size={12} />
              待签字
            </div>
          </div>

          <div className="p-8 flex-1 bg-slate-100 flex items-center justify-center min-h-[500px]">
            <motion.div 
              layoutId="document"
              className="bg-white w-full max-w-lg aspect-[1/1.414] shadow-2xl relative p-12 transition-transform hover:scale-[1.01] cursor-zoom-in"
            >
              <div className="border-2 border-slate-200 h-full p-8 flex flex-col space-y-6">
                <h4 className="text-xl font-bold text-center border-b-2 border-slate-900 pb-4">生涯规划承诺书</h4>
                <div className="space-y-4 text-[10px] text-slate-600 leading-relaxed font-serif">
                  <p>本人 <strong>[张同学]</strong> 经过近期的职业兴趣测评及 AI 模拟面试，对自身的生涯发展有了清晰的认知。现郑重承诺以下行动方案：</p>
                  <p>1. 完成人工智能工程师岗位的深度行业调研。</p>
                  <p>2. 每周至少投入 10 小时进行相关技能（Python/机器学习）的学习。</p>
                  <p>3. 主动预约生涯导师进行一次一对一咨询，优化简历及面试策略。</p>
                  <p className="border-t pt-4">本人确认已知晓并同意以上规划内容，并愿意为此付出努力。</p>
                </div>
                
                <div className="mt-auto pt-12 flex flex-col items-end">
                  <div className="w-48 border-b-2 border-slate-900 pb-2 relative h-12 flex items-end">
                    {isSigned && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-1 right-8 italic font-serif text-xl text-blue-800">
                        Zhang T.
                      </motion.div>
                    )}
                    <span className="text-[8px] absolute right-0 bottom-1 text-slate-400 uppercase font-bold">Signature / 签名</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">日期：2026-04-18</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black mb-2 italic">操作面板</h3>
            <p className="text-xs text-slate-400 mb-8 font-medium">请在阅读上方承诺书后点击按钮签字</p>

            {!isSigned ? (
              <button 
                onClick={handleStartSign}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group"
              >
                <Signature size={20} className="group-hover:rotate-12 transition-transform" />
                立即手写签名
              </button>
            ) : (
              <div className="space-y-4">
                <div className="w-full bg-emerald-50 text-emerald-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 border border-emerald-100 italic">
                  <CheckCircle2 size={20} />
                  已完成打卡
                </div>
                <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
                  下载已存证文本
                  <ExternalLink size={16} />
                </button>
              </div>
            )}
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-3xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Clock size={16} className="text-blue-400" />
              最近签字历史
            </h4>
            <div className="space-y-4">
              {[
                { title: '诚信考试承诺书', date: '2026-04-10' },
                { title: '暑期社会实践申请', date: '2026-03-25' },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between pb-3 border-b border-white/10 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-bold">{h.title}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{h.date}</p>
                  </div>
                  <ChevronRight size={14} className="text-white/20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Modal */}
      <AnimatePresence>
        {showSignature && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
              onClick={() => setShowSignature(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">手写签名确认</h3>
                  <p className="text-xs text-slate-400 italic">请在空白区域书写姓名</p>
                </div>
                <button onClick={() => setShowSignature(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 bg-slate-50 p-6">
                <canvas 
                  ref={canvasRef}
                  width={600}
                  height={300}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full aspect-[2/1] bg-white border-2 border-dashed border-slate-200 rounded-2xl cursor-crosshair shadow-inner"
                />
              </div>

              <div className="p-6 bg-white flex items-center justify-between">
                <button 
                  onClick={clearCanvas}
                  className="px-6 py-2 text-sm font-bold border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-50 transition-colors"
                >
                  <RotateCcw size={16} />
                   重写
                </button>
                <button 
                  onClick={handleSignComplete}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-200"
                >
                  确认签名
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
