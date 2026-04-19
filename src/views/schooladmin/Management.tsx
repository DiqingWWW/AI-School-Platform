import React from 'react';
import { useTheme } from '../../components/ThemeContext';
import { 
  BarChart3, 
  Users, 
  UserPlus, 
  FileUp, 
  Search, 
  MoreHorizontal,
  Mail,
  Filter,
  ArrowRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export function SchoolManagement() {
  const { currentUser } = useTheme();

  const data = [
    { name: '计算机一班', value: 85, color: '#3b82f6' },
    { name: '软件工程二班', value: 72, color: '#3b82f6' },
    { name: '人工智能班', value: 94, color: '#3b82f6' },
    { name: '大数据专班', value: 65, color: '#3b82f6' },
  ];

  const students = [
    { id: '20220101', name: '张同学', class: '计算机一班', completed: true, result: 'RAS' },
    { id: '20220102', name: '王同学', class: '计算机一班', completed: false, result: '-' },
    { id: '20220103', name: '李同学', class: '计算机一班', completed: true, result: 'ISE' },
    { id: '20220104', name: '赵同学', class: '人工智能班', completed: true, result: 'IRS' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-main">学校资源管理</h1>
          <p className="text-slate-500">监控测评进度，管理全校/班级用户数据。</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all">
            <FileUp size={16} />
            批量导入学生
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
            <UserPlus size={16} />
            新增账号
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="text-blue-600" />
              班级测评完成率排行
            </h3>
            <select className="text-xs font-bold bg-slate-100 border-none rounded-lg py-1 px-3">
              <option>本学期</option>
              <option>上学期</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col">
          <h3 className="text-xl font-bold mb-6">快捷概览</h3>
          <div className="space-y-6 flex-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">待测评学生</span>
              <span className="text-2xl font-black italic">142</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">今日模拟面试</span>
              <span className="text-2xl font-black italic text-blue-400">28</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">异常记录</span>
              <span className="text-2xl font-black italic text-red-500">03</span>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400 mb-2 font-medium">模型运行状态</p>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Gemini 3.0 Pro 稳定运行
              </div>
            </div>
          </div>
          <button className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 border border-white/10">
            查看异常日志
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs">
              <Search size={14} className="text-slate-400" />
              搜索学生姓名或学号...
            </div>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
              <Filter size={16} />
            </button>
          </div>
          <button className="text-xs font-bold text-blue-600 hover:underline">查看全部列表</button>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-white border-b border-slate-50">
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">学号</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">姓名</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">班级</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">测评状态</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">特征码</th>
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">操作</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-all group">
                <td className="p-4 text-sm font-medium text-slate-600">{s.id}</td>
                <td className="p-4">
                  <span className="font-bold text-text-main group-hover:text-blue-600 transition-colors cursor-pointer">{s.name}</span>
                </td>
                <td className="p-4 text-sm text-slate-500">{s.class}</td>
                <td className="p-4">
                  <div className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                    s.completed ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                  )}>
                    <div className={cn("w-1 h-1 rounded-full", s.completed ? "bg-emerald-600" : "bg-slate-400")} />
                    {s.completed ? '已完成' : '待处理'}
                  </div>
                </td>
                <td className="p-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-blue-50 text-blue-600 rounded border border-blue-100">{s.result}</span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-white rounded-lg hover:shadow-sm border border-transparent hover:border-slate-100 transition-all text-slate-400 hover:text-blue-600">
                      <Mail size={16} />
                    </button>
                    <button className="p-2 hover:bg-white rounded-lg hover:shadow-sm border border-transparent hover:border-slate-100 transition-all text-slate-400">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
