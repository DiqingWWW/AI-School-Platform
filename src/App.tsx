import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import { Sidebar } from './components/layout/Sidebar';
import { Login } from './views/Login';
import { StudentDashboard } from './views/student/Dashboard';
import { Assessment } from './views/student/Assessment';
import { AIInterview } from './views/student/AIInterview';
import { CheckIn } from './views/student/CheckIn';
import { TenantManagement } from './views/superadmin/TenantManagement';
import { SchoolManagement } from './views/schooladmin/Management';
import { Menu, Bell, Search, UserCircle, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { cn } from './lib/utils';
import Markdown from 'react-markdown';

// AI Consulting Component (Simple version in App to keep logic localized)
const CareerConsulting = () => {
  const [messages, setMessages] = React.useState<{role: string, content: string}[]>([
    { role: 'ai', content: '你好！我是你的职业生涯规划助手。你可以询问我关于职业目标、技能提升或行业选择的任何问题。' }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `你是一个专业的大学毕业生职业生涯规划师。用户向你咨询这个话题：${userMsg}。请结合实际职场情况和前瞻性视角给予建议。回复请使用markdown格式。` }] }
        ],
      });
      setMessages(prev => [...prev, { role: 'ai', content: response.text || '没听清，请再说一遍？' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', content: '抱歉，我现在有点忙，稍后再试。' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-xl border border-border-main overflow-hidden shadow-sm">
      <div className="p-6 border-b border-border-main flex items-center gap-3 bg-slate-50/50">
        <div className="w-10 h-10 bg-primary-main/10 rounded-lg flex items-center justify-center text-primary-main">
          <BrainCircuit size={22} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-text-main">智能职业生涯顾问</h3>
          <p className="text-[11px] text-slate-400">基于 Gemini AI 的专业职业规划建议库</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar bg-white">
        {messages.map((m, i) => (
          <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[85%] px-4 py-3 rounded-lg text-sm prose prose-slate",
              m.role === 'user' ? "bg-primary-main text-white" : "bg-slate-50 text-text-main border border-slate-100 shadow-sm"
            )}>
              <Markdown>{m.content}</Markdown>
            </div>
          </div>
        ))}
        {loading && <div className="text-[11px] text-slate-400 animate-pulse font-medium">系统正在为您生成定制化建议...</div>}
      </div>
      <div className="p-6 border-t border-border-main bg-slate-50/30 flex gap-3">
        <input 
          className="flex-1 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:border-primary-main outline-none transition-all"
          placeholder="请输入您在职业选择或技能提升方面的困惑..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button 
          onClick={sendMessage}
          disabled={loading}
          className="bg-primary-main text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 disabled:bg-slate-200 transition-all shadow-sm"
        >
          发送
        </button>
      </div>
    </div>
  );
};

// Mock views for other roles to keep it simple
const UnderConstruction = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
    <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center">
      <Search size={40} />
    </div>
    <h2 className="text-xl font-bold">{title} 开发中</h2>
    <p>该模块在 Demo 中尚未开放，请尝试其他功能。</p>
  </div>
);

function AppContent() {
  const { currentUser, isPlatformTheme } = useTheme();
  const [currentPath, setCurrentPath] = React.useState('home');

  if (!currentUser) {
    return <Login />;
  }

  const pathMapping: Record<string, string> = {
    'home': '工作台',
    'assessment': '生涯测评',
    'interview': 'AI面试',
    'consulting': '生涯咨询',
    'checkin': '任务打卡',
    'tenants': '租户管理',
    'users': '用户管理',
    'config': '系统配置',
    'data': '数据看板',
    'models': '模型管理',
    'management': '教务管理',
    'analysis': '测评分析',
    'notifications': '通知管理'
  };

  const renderContent = () => {
    // Shared Logic
    if (currentUser.role === 'SUPER_ADMIN') {
      switch (currentPath) {
        case 'tenants': return <TenantManagement />;
        default: return <UnderConstruction title={currentPath} />;
      }
    }

    if (currentUser.role === 'TENANT_ADMIN' || currentUser.role === 'TEACHER') {
      switch (currentPath) {
        case 'dashboard':
        case 'management':
          return <SchoolManagement />;
        default: return <UnderConstruction title={currentPath} />;
      }
    }

    if (currentUser.role === 'STUDENT') {
      switch (currentPath) {
        case 'home': return <StudentDashboard />;
        case 'assessment': return <Assessment />;
        case 'interview': return <AIInterview />;
        case 'checkin': return <CheckIn />;
        case 'consulting': return <CareerConsulting />;
        default: return <UnderConstruction title={currentPath} />;
      }
    }
    
    return <UnderConstruction title={`${currentUser.role} ${currentPath}`} />;
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar currentPath={currentPath} onNavigate={setCurrentPath} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-[var(--color-bg-main)] relative overflow-hidden">
        {/* Content Area - shifted up since header is removed */}
        <div className="flex-1 overflow-y-auto pt-12 p-8 custom-scrollbar relative">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
