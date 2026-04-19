import React from 'react';
import { useTheme } from '../../components/ThemeContext';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  School,
  ExternalLink,
  ShieldAlert,
  BarChart4
} from 'lucide-react';
import { cn } from '../../lib/utils';

export function TenantManagement() {
  const { isPlatformTheme } = useTheme();

  const tenants = [
    { name: '清华大学', status: 'active', users: '12,450', createdAt: '2026-01-12' },
    { name: '北京大学', status: 'active', users: '10,890', createdAt: '2026-02-05' },
    { name: '复旦大学', status: 'frozen', users: '8,200', createdAt: '2026-03-20' },
    { name: '浙江大学', status: 'active', users: '15,300', createdAt: '2026-01-30' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={cn("text-3xl font-black tracking-tight uppercase", isPlatformTheme ? "text-text-main" : "text-blue-900")}>
            租户管理 <span className="text-xs font-normal lowercase ml-2 opacity-50">Tenant Lifecycle</span>
          </h1>
        </div>
        <button className={cn(
          "flex items-center gap-2 px-6 py-3 font-bold rounded-lg transition-all",
          isPlatformTheme ? "bg-text-main text-white hover:bg-zinc-800" : "bg-blue-600 text-white shadow-lg"
        )}>
          <Plus size={18} />
          新增租户
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '总租户数', value: '420+', icon: School },
          { label: '活跃用户', value: '1.2M', icon: Filter },
          { label: '异常告警', value: '03', icon: ShieldAlert },
          { label: '资源用量', value: '88%', icon: BarChart4 },
        ].map((s) => (
          <div key={s.label} className="bg-white p-6 rounded-xl border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{s.label}</span>
              <s.icon size={16} />
            </div>
            <p className="text-3xl font-black italic">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-black overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="p-4 border-b border-black flex items-center justify-between bg-zinc-50">
          <div className="flex gap-2">
            <div className="px-3 py-1.5 bg-white border border-black flex items-center gap-2 text-xs font-bold">
              <Search size={14} />
              搜索租户...
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-black hover:bg-zinc-100 text-xs font-bold uppercase">EXPORT CSV</button>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-black">
              <th className="p-4 text-xs font-black uppercase italic border-r border-black">租户名称</th>
              <th className="p-4 text-xs font-black uppercase italic border-r border-black">状态</th>
              <th className="p-4 text-xs font-black uppercase italic border-r border-black">累计用户</th>
              <th className="p-4 text-xs font-black uppercase italic border-r border-black">创建日期</th>
              <th className="p-4 text-xs font-black uppercase italic">操作</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((t, i) => (
              <tr key={i} className="hover:bg-zinc-50 transition-colors border-b border-black last:border-0 group">
                <td className="p-4 font-bold border-r border-black">{t.name}</td>
                <td className="p-4 border-r border-black text-xs">
                  <span className={cn(
                    "px-2 py-0.5 border border-black font-bold uppercase",
                    t.status === 'active' ? "bg-emerald-400" : "bg-red-400"
                  )}>
                    {t.status}
                  </span>
                </td>
                <td className="p-4 border-r border-black font-mono text-sm">{t.users}</td>
                <td className="p-4 border-r border-black font-mono text-sm">{t.createdAt}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-black hover:text-white border border-transparent hover:border-black rounded transition-all">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-1.5 hover:bg-black hover:text-white border border-transparent hover:border-black rounded transition-all">
                      <MoreVertical size={16} />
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
