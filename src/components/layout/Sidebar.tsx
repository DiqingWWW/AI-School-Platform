import React from 'react';
import { useTheme } from '../ThemeContext';
import { UserRole, User } from '../../types';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  Database, 
  BrainCircuit, 
  School,
  GraduationCap,
  ClipboardCheck,
  MessageSquare,
  LogOut,
  ChevronRight,
  UserCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavItem {
  title: string;
  icon: React.ElementType;
  roles: UserRole[];
  path: string;
}

const menuItems: NavItem[] = [
  // Super Admin
  { title: '租户管理', icon: School, roles: ['SUPER_ADMIN'], path: 'tenants' },
  { title: '用户概览', icon: Users, roles: ['SUPER_ADMIN'], path: 'users' },
  { title: '系统配置', icon: Settings, roles: ['SUPER_ADMIN'], path: 'config' },
  { title: '数据看板', icon: Database, roles: ['SUPER_ADMIN'], path: 'data' },
  { title: '模型管理', icon: BrainCircuit, roles: ['SUPER_ADMIN'], path: 'models' },

  // Tenant Admin / Teacher
  { title: '工作台', icon: LayoutDashboard, roles: ['TENANT_ADMIN', 'TEACHER'], path: 'dashboard' },
  { title: '班级管理', icon: Users, roles: ['TENANT_ADMIN', 'TEACHER'], path: 'management' },
  { title: '测评分析', icon: ClipboardCheck, roles: ['TENANT_ADMIN', 'TEACHER'], path: 'analysis' },
  { title: '通知管理', icon: MessageSquare, roles: ['TENANT_ADMIN'], path: 'notifications' },

  // Student
  { title: '我的工作台', icon: LayoutDashboard, roles: ['STUDENT'], path: 'home' },
  { title: '生涯测评', icon: ClipboardCheck, roles: ['STUDENT'], path: 'assessment' },
  { title: 'AI面试', icon: MessageSquare, roles: ['STUDENT'], path: 'interview' },
  { title: '生涯咨询', icon: BrainCircuit, roles: ['STUDENT'], path: 'consulting' },
  { title: '任务打卡', icon: ClipboardCheck, roles: ['STUDENT'], path: 'checkin' },
];

export function Sidebar({ currentPath, onNavigate }: { currentPath: string, onNavigate: (path: string) => void }) {
  const { isPlatformTheme, currentUser, setCurrentUser } = useTheme();

  if (!currentUser) return null;

  const items = menuItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <aside className={cn(
      "w-[240px] border-r flex flex-col h-screen transition-colors duration-300",
      isPlatformTheme ? "bg-white border-slate-300" : "bg-white border-border-main"
    )}>
      <div className={cn(
        "p-6 text-[20px] font-bold border-b mb-4 tracking-tight",
        isPlatformTheme ? "border-slate-300 text-text-main" : "border-border-main text-primary-main"
      )}>
        {isPlatformTheme ? "系统管理平台" : "清华大学教育平台"}
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {items.map((item) => (
          <button
            key={item.title}
            onClick={() => onNavigate(item.path)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all text-left",
              currentPath === item.path
                ? (isPlatformTheme ? "bg-text-main text-white" : "bg-accent-main text-primary-main")
                : (isPlatformTheme ? "text-gray-600 hover:bg-gray-100" : "text-text-muted hover:bg-slate-50 hover:text-primary-main")
            )}
          >
            <item.icon size={18} />
            {item.title}
          </button>
        ))}
      </nav>

      <div className={cn(
        "p-4 border-t",
        isPlatformTheme ? "border-slate-300" : "border-slate-200"
      )}>
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
            <UserCircle className="text-slate-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold truncate text-text-main">{currentUser.name}</p>
              <button 
                onClick={() => {
                  const roles: UserRole[] = ['STUDENT', 'TEACHER', 'TENANT_ADMIN', 'SUPER_ADMIN'];
                  const currentIndex = roles.indexOf(currentUser.role);
                  const nextRole = roles[(currentIndex + 1) % roles.length];
                  setCurrentUser({ ...currentUser, role: nextRole });
                }}
                className="text-[10px] text-primary-main font-bold hover:underline"
              >
                切换
              </button>
            </div>
            <p className="text-xs text-slate-500 truncate">
              {currentUser.role === 'STUDENT' ? '学生' : 
               currentUser.role === 'SUPER_ADMIN' ? '平台管理员' : 
               currentUser.role === 'TENANT_ADMIN' ? '校管理员' : '教师'}
            </p>
          </div>
        </div>

        <button 
          onClick={() => setCurrentUser(null)}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-semibold"
        >
          <LogOut size={18} />
          退出登录
        </button>
      </div>
    </aside>
  );
}
