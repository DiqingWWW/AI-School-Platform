export type UserRole = 'SUPER_ADMIN' | 'TENANT_ADMIN' | 'TEACHER' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  tenantId: string;
  avatar?: string;
  email?: string;
  studentId?: string;
  className?: string;
}

export interface Tenant {
  id: string;
  name: string;
  schoolName: string;
  contact: string;
  phone: string;
  status: 'active' | 'frozen';
  createdAt: string;
}

export interface CareerAssessment {
  id: string;
  title: string;
  type: 'RIASEC' | 'MBTI' | 'VALUE' | 'ABILITY';
  progress: number;
  completed: boolean;
  result?: any;
}

export interface TaskCheckIn {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  status: 'pending' | 'completed';
  signature?: string;
  completedAt?: string;
}
