import React, { useState } from 'react';
import { Task, User, TaskStatus } from '../types';
import { 
  Plus, 
  MoreVertical, 
  Calendar, 
  MessageSquare, 
  Trash2,
  CheckCircle,
  Clock,
  Circle,
  Send,
  User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface TaskBoardProps {
  tasks: Task[];
  users: User[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const COLUMNS: { id: TaskStatus; label: string; color: string }[] = [
  { id: 'todo', label: 'To Do', color: 'bg-slate-400' },
  { id: 'in-progress', label: 'In Progress', color: 'bg-amber-500' },
  { id: 'review', label: 'In Review', color: 'bg-indigo-500' },
  { id: 'completed', label: 'Completed', color: 'bg-emerald-500' },
];

export const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, users, onUpdateTask, onDeleteTask }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [commentText, setCommentText] = useState('');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'low': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const handleStatusChange = (task: Task, newStatus: TaskStatus) => {
    onUpdateTask({ ...task, status: newStatus });
    toast.success(`Task moved to ${newStatus.replace('-', ' ')}`);
  };

  const handleAddComment = () => {
    if (!selectedTask || !commentText.trim()) return;

    const newComment = {
      id: crypto.randomUUID(),
      text: commentText.trim(),
      authorId: '1', // Current user
      createdAt: new Date().toISOString(),
    };

    const updatedTask = {
      ...selectedTask,
      comments: [...selectedTask.comments, newComment],
    };

    onUpdateTask(updatedTask);
    setSelectedTask(updatedTask);
    setCommentText('');
    toast.success('Follow-up comment added');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex gap-6 overflow-x-auto pb-6 scrollbar-hide select-none">
        {COLUMNS.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-80 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${column.color}`} />
                <h3 className="font-bold text-slate-900">{column.label}</h3>
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-md text-xs font-bold">
                  {tasks.filter(t => t.status === column.id).length}
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-4 min-h-[200px]">
              {tasks.filter(t => t.status === column.id).map((task) => {
                const assignee = users.find(u => u.id === task.assigneeId);
                
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-[0.98]"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if(confirm('Are you sure you want to delete this task?')) {
                            onDeleteTask(task.id);
                          }
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 transition-all text-slate-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="font-semibold text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                      {task.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-4">{task.description}</p>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <img 
                          src={assignee?.avatar} 
                          alt={assignee?.name} 
                          className="w-6 h-6 rounded-full border border-slate-100 object-cover" 
                        />
                        <span className="text-[10px] font-medium text-slate-500">{assignee?.name.split(' ')[0]}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-slate-400">
                        {task.comments.length > 0 && (
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3 text-indigo-500" />
                            <span className="text-[10px] font-bold text-indigo-500">{task.comments.length}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span className="text-[10px]">{format(new Date(task.dueDate), 'MMM d')}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              
              {tasks.filter(t => t.status === column.id).length === 0 && (
                <div className="border-2 border-dashed border-slate-200 rounded-xl h-24 flex items-center justify-center">
                  <p className="text-slate-400 text-sm font-medium">No tasks yet</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-indigo-600 w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 uppercase tracking-tight">Task Details & Follow-up</span>
                </div>
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-500"
                >
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-3">{selectedTask.title}</h2>
                      <p className="text-slate-600 leading-relaxed text-sm md:text-base">{selectedTask.description}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-indigo-600" /> 
                          Follow-up History
                        </h3>
                        <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          {selectedTask.comments.length} updates
                        </span>
                      </div>
                      
                      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                        {selectedTask.comments.length > 0 ? (
                          selectedTask.comments.map((c, i) => (
                            <motion.div 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              key={c.id} 
                              className="bg-slate-50 p-4 rounded-xl border border-slate-100"
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center text-[8px] text-white font-bold">SC</div>
                                <span className="text-xs font-bold text-slate-700">Sarah Connor</span>
                                <span className="text-[10px] text-slate-400 ml-auto">
                                  {format(new Date(c.createdAt), 'MMM d, h:mm a')}
                                </span>
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed">{c.text}</p>
                            </motion.div>
                          ))
                        ) : (
                          <div className="text-center py-8 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                            <p className="text-sm text-slate-400 italic">No follow-ups recorded yet.</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="relative mt-4">
                        <textarea 
                          placeholder="Add a progress update or follow-up note..."
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px] shadow-sm transition-all"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleAddComment();
                            }
                          }}
                        />
                        <button 
                          onClick={handleAddComment}
                          disabled={!commentText.trim()}
                          className="absolute bottom-3 right-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-md active:scale-95"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Status</label>
                      <select 
                        value={selectedTask.status}
                        onChange={(e) => handleStatusChange(selectedTask, e.target.value as TaskStatus)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
                      >
                        {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Assignee</label>
                      <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                        <img src={users.find(u => u.id === selectedTask.assigneeId)?.avatar} className="w-10 h-10 rounded-xl object-cover" alt="" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">{users.find(u => u.id === selectedTask.assigneeId)?.name}</p>
                          <p className="text-[10px] text-slate-500">{users.find(u => u.id === selectedTask.assigneeId)?.role}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Due Date</label>
                      <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                        <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-rose-500" />
                        </div>
                        <span className="text-sm font-bold text-slate-700">{format(new Date(selectedTask.dueDate), 'MMMM d, yyyy')}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Priority</label>
                      <div className={`flex items-center gap-3 p-3 border rounded-xl shadow-sm ${getPriorityColor(selectedTask.priority)}`}>
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-bold capitalize">{selectedTask.priority} Priority</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        if(confirm('Permanently delete this task?')) {
                          onDeleteTask(selectedTask.id);
                          setSelectedTask(null);
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 text-rose-600 bg-rose-50 hover:bg-rose-100 py-3 rounded-xl text-xs font-bold transition-all mt-4 border border-rose-100"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Permanently
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="px-8 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
                >
                  Close View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};