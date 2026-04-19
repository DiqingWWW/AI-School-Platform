import React from 'react';
import { useTheme } from '../../components/ThemeContext';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Award, 
  Rocket, 
  Compass, 
  Target,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { 
  RadialBarChart, 
  RadialBar, 
  ResponsiveContainer, 
  PolarAngleAxis 
} from 'recharts';

export function StudentDashboard() {
  const { currentUser } = useTheme();

  const progressData = [
    { value: 45, fill: '#2563eb' }
  ];

  const tasks = [
    { id: 1, title: '兴趣测评 (RIASEC)', status: 'todo', desc: '探索你的职业兴趣倾向' },
    { id: 2, title: 'AI 模拟面试', status: 'doing', desc: '练习人工智能工程师岗位面试' },
    { id: 3, title: '职业规划作业签字', status: 'pending', desc: '需要你的数字签名确认' },
  ];

  const stats = [
    { label: '已探索职业', value: 12, icon: Compass, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'AI 咨询时长', value: '45min', icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: '获得勋章', value: 3, icon: Award, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-main">欢迎回来，{currentUser?.name}</h1>
          <p className="text-slate-500 text-sm">监控您的学习进度与生涯探索足迹。</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="text-xs font-semibold text-slate-600">在线</span>
        </div>
      </div>

      {/* Main Business-style Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Card - Professional Version */}
        <div className="lg:col-span-2 roadmap-gradient rounded-xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-[120px] h-[120px] rounded-full progress-circle-conic flex items-center justify-center text-[24px] font-bold text-primary-main shadow-inner border border-slate-100">
              45%
            </div>

            <div className="flex-1 space-y-5">
              <div>
                <h2 className="text-xl font-bold text-text-main">我的生涯路线图</h2>
                <p className="text-slate-400 text-xs mt-1">当前阶段：自我探索期 (45%)</p>
              </div>

              <div className="space-y-2">
                {tasks.map((task, idx) => (
                  <div 
                    key={task.id}
                    className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-lg border border-slate-100 hover:border-primary-main/20 transition-all cursor-pointer group/item text-text-main"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium">{idx + 1}. {task.title}</p>
                    </div>
                    {task.status === 'todo' ? (
                      <button className="bg-primary-main text-white px-4 py-1.5 rounded-md text-xs font-bold shadow-sm hover:bg-blue-700 transition-colors">
                        立即开始
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-slate-400">进行中</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footprint/Stats Card - Professional Version */}
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-center gap-1 shadow-sm hover:border-primary-main/30 transition-all">
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">{stat.label}</p>
              <div className="flex items-baseline gap-1">
                <p className="text-3xl font-bold text-text-main tracking-tight">
                  {stat.value === 12 ? '12' : stat.value === '45min' ? '45' : '3'}
                </p>
                {stat.value === '45min' && <span className="text-xs font-bold text-slate-400">min</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications and more */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h4 className="font-bold text-text-main mb-4">最新通知</h4>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="shrink-0 w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-medium text-slate-800">关于开展“校园招聘周”活动的通知</p>
                  <p className="text-xs text-slate-400">2026-04-15</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white flex items-center justify-between">
          <div>
            <h4 className="font-bold mb-1">AI 职业推荐</h4>
            <p className="text-xs text-indigo-100">基于你的测评结果，我们发现了 3 个高匹配度岗位</p>
          </div>
          <button className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors backdrop-blur-md">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
