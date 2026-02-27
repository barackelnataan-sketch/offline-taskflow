import React from 'react';
import { User, Task } from '../types';
import { Mail, Phone, MoreHorizontal, UserPlus } from 'lucide-react';

interface TeamListProps {
  users: User[];
  tasks: Task[];
}

export const TeamList: React.FC<TeamListProps> = ({ users, tasks }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Members</h1>
          <p className="text-slate-500">Manage your workspace collaborators.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold hover:bg-indigo-700 transition-all shadow-sm">
          <UserPlus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => {
          const userTasks = tasks.filter(t => t.assigneeId === user.id);
          const activeTasks = userTasks.filter(t => t.status !== 'completed').length;
          
          return (
            <div key={user.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="relative">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-16 h-16 rounded-2xl object-cover" 
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                  </div>
                  <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
                  <p className="text-slate-500 text-sm">{user.role}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Tasks</p>
                    <p className="text-lg font-bold text-slate-900">{userTasks.length}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Active</p>
                    <p className="text-lg font-bold text-indigo-600">{activeTasks}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all">
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">
                    Profile
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};