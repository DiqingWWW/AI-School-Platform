import React, { useState } from 'react';
import { useTheme } from '../components/ThemeContext';
import { UserRole, User } from '../types';
import { GraduationCap, ShieldCheck, UserCheck, BookOpen, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function Login() {
  const { setCurrentUser, setIsPlatformTheme } = useTheme();

  const handleSelectRole = (role: UserRole) => {
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'SUPER_ADMIN' ? '平台管理员' : (role === 'TENANT_ADMIN' ? '校方管理员' : (role === 'TEACHER' ? '李老师' : '张同学')),
      role: role,
      tenantId: 'tenant_1',
      className: role === 'TEACHER' || role === 'STUDENT' ? '计算机一班' : undefined,
    };
    
    setIsPlatformTheme(role === 'SUPER_ADMIN');
    setCurrentUser(mockUser);
  };

  const roles = [
    { id: 'SUPER_ADMIN', name: '平台管理员', icon: ShieldCheck, desc: '租户管理 / 模型配置', color: 'bg-zinc-900', hover: 'hover:bg-zinc-800' },
    { id: 'TENANT_ADMIN', name: '校方管理员', icon: UserCheck, desc: '学校信息 / 用户导入', color: 'bg-blue-600', hover: 'hover:bg-blue-700' },
    { id: 'TEACHER', name: '教师入口', icon: BookOpen, desc: '班级测评 / 任务发布', color: 'bg-indigo-500', hover: 'hover:bg-indigo-600' },
    { id: 'STUDENT', name: '学生入口', icon: GraduationCap, desc: '生涯测评 / AI面试', color: 'bg-emerald-500', hover: 'hover:bg-emerald-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full text-center"
      >
        <h1 className="text-4xl font-black text-text-main mb-2">AI 教育平台</h1>
        <p className="text-slate-500 mb-12 italic">选择您的身份切入生涯规划之旅</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => handleSelectRole(role.id as UserRole)}
              className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-transparent hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center text-text-main"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3",
                role.color,
                "text-white shadow-lg"
              )}>
                <role.icon size={32} />
              </div>
              <h3 className="text-lg font-bold mb-1">{role.name}</h3>
              <p className="text-xs text-slate-400 mb-6">{role.desc}</p>
              <div className="mt-auto w-full flex items-center justify-center gap-2 group-hover:text-blue-600 font-semibold text-sm">
                进入工作台
                <ChevronRight size={16} />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-slate-400 text-xs">
          © 2026 AI School 教育平台 · 版权所有
        </div>
      </motion.div>
    </div>
  );
}
