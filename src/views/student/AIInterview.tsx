import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  Send, 
  Settings, 
  MoreHorizontal, 
  AlertCircle,
  Brain,
  MessageSquare,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'ai' | 'user';
  content: string;
}

export function AIInterview() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: '欢迎参加 AI 模拟面试练习。我是你的 AI 面试官。今天我们将针对“人工智能产品经理”这一岗位进行面试。' },
    { role: 'ai', content: '首先，请简要介绍一下你自己，并分享一个你参与过的最具挑战性的项目经验。' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsThinking(true);

    // Mock AI Response with typing effect logic
    setTimeout(() => {
      const responses = [
        "这个项目非常有意义。在这个过程中，你是如何量化你的产出结果的？",
        "听起来你在处理跨团队沟通时很有心得。那么如果在项目中遇到由于技术限制导致的需求变动，你会如何处理？",
        "作为产品经理，你认为技术实现和用户体验之间最好的平衡点应该在哪里？"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { role: 'ai', content: randomResponse }]);
      setIsThinking(false);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Professional Interview Interface */}
        <div className="w-80 border-r border-slate-200 flex flex-col items-center justify-center p-8 bg-white">
          <div className="relative w-48 h-48 mb-8">
            <div className="absolute inset-0 rounded-full border border-slate-100 bg-slate-50 shadow-inner" />
            <img 
              src="https://picsum.photos/seed/ai-avatar/400/400" 
              alt="AI Interviewer" 
              referrerPolicy="no-referrer"
              className="absolute inset-4 rounded-full object-cover border-2 border-white shadow-md grayscale-[0.3]"
            />
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white shadow-sm" title="在线" />
          </div>
          
          <div className="w-full flex items-end justify-center gap-1 h-8 px-4">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: isThinking ? ['30%', '100%', '30%'] : '30%' 
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 0.6 + Math.random() * 0.4,
                  delay: i * 0.05
                }}
                className={cn(
                  "w-1 rounded-full",
                  isThinking ? "bg-primary-main" : "bg-slate-200"
                )}
              />
            ))}
          </div>
          <p className="mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center px-4">
            AI 面试官已就绪 · 实时会话
          </p>
          
          <div className="mt-auto w-full p-4 border-t border-slate-100">
            <button className="w-full py-2 px-4 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
              <Settings size={14} />
              音视频设置
            </button>
          </div>
        </div>

        {/* Right: Chat Interface */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-main/5 rounded-lg border border-primary-main/10 text-primary-main">
                <Brain size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-main leading-none mb-1">模拟面试练习</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">岗位：人工智能产品经理</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-primary-main text-white rounded-lg text-xs font-bold shadow-sm hover:bg-blue-700 transition-colors">
              结束并生成报告
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30"
          >
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex items-start gap-3",
                  msg.role === 'user' ? "flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border",
                  msg.role === 'ai' ? "bg-white border-slate-200 text-primary-main" : "bg-primary-main border-primary-main text-white"
                )}>
                  {msg.role === 'ai' ? <Sparkles size={14} /> : <UserCircle size={14} />}
                </div>
                <div className={cn(
                  "max-w-[75%] px-4 py-2.5 rounded-lg text-sm leading-relaxed shadow-sm",
                  msg.role === 'ai' 
                    ? "bg-white border border-slate-200 text-text-main" 
                    : "bg-primary-main text-white"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            
            {isThinking && (
              <div className="flex items-center gap-2 text-slate-400 font-medium text-[11px] ml-10">
                <div className="flex gap-1">
                  <span className="w-1 h-1 bg-primary-main/40 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-1 h-1 bg-primary-main/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1 h-1 bg-primary-main/40 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
                正在思考您的回答...
              </div>
            )}
          </div>

          <div className="p-6 border-t border-slate-100 bg-white">
            <div className="bg-slate-50 border border-slate-200 rounded-lg flex items-center p-1.5 transition-all focus-within:border-primary-main">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="请输入您的回答..."
                className="flex-1 bg-transparent border-0 focus:ring-0 text-sm text-text-main placeholder:text-slate-400 px-3 py-1.5"
              />
              <button 
                onClick={handleSend}
                disabled={isThinking || !input.trim()}
                className="w-8 h-8 bg-primary-main hover:bg-blue-700 disabled:bg-slate-200 text-white rounded-md flex items-center justify-center transition-colors shadow-sm"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="mt-4 flex items-center justify-center gap-10">
              <button className="flex items-center gap-2 text-[11px] font-bold text-slate-400 hover:text-text-main transition-colors">
                <Mic size={14} className="text-primary-main" />
                使用语音回答
              </button>
              <button className="flex items-center gap-2 text-[11px] font-bold text-slate-400 hover:text-red-500 transition-colors">
                <AlertCircle size={14} />
                举报违规内容
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const UserCircle = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
