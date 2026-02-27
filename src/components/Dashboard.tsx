import React from 'react';
import { Task, User } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { format } from 'date-fns';

interface DashboardProps {
  tasks: Task[];
  users: User[];
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks, users }) => {
  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'completed').length, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Overdue', value: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-100' },
  ];

  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back!</h1>
        <p className="text-slate-500">Here's what's happening with your projects today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent Assignments</h2>
            <button className="text-indigo-600 text-sm font-semibold hover:underline">View all</button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentTasks.length > 0 ? (
              recentTasks.map(task => {
                const assignee = users.find(u => u.id === task.assigneeId);
                return (
                  <div key={task.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 overflow-hidden">
                      <img src={assignee?.avatar} alt={assignee?.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 truncate">{task.title}</h4>
                      <p className="text-xs text-slate-500">Assigned to {assignee?.name}</p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        task.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                        task.status === 'in-progress' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {task.status.replace('-', ' ')}
                      </span>
                      <div className="flex items-center gap-1 text-slate-400 text-[10px]">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(task.dueDate), 'MMM d, yyyy')}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b410cc62-eff0-4353-b204-482797a0e756/empty-state-illustration-dd4b4f7f-1772197817087.webp" 
                  alt="Empty" 
                  className="w-32 h-32 mx-auto mb-4 opacity-50 grayscale"
                />
                <p className="text-slate-500">No tasks assigned yet.</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-slate-900 mb-6">Team Activity</h2>
          <div className="space-y-6">
            {users.slice(0, 4).map((user) => {
              const userTasks = tasks.filter(t => t.assigneeId === user.id);
              const completionRate = userTasks.length > 0 
                ? Math.round((userTasks.filter(t => t.status === 'completed').length / userTasks.length) * 100) 
                : 0;
              
              return (
                <div key={user.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={user.avatar} className="w-6 h-6 rounded-full" alt="" />
                      <span className="text-sm font-medium text-slate-700">{user.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">{completionRate}% done</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full" 
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};