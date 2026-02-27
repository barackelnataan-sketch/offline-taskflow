import { Task, User } from '../types';

const STORAGE_KEYS = {
  TASKS: 'offline_task_manager_tasks',
  USERS: 'offline_task_manager_users',
};

export const defaultUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    role: 'Lead Developer',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b410cc62-eff0-4353-b204-482797a0e756/avatar-1-c481cb6d-1772197817501.webp',
  },
  {
    id: '2',
    name: 'James Wilson',
    role: 'UI/UX Designer',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b410cc62-eff0-4353-b204-482797a0e756/avatar-2-3b36e178-1772197819830.webp',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Project Manager',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b410cc62-eff0-4353-b204-482797a0e756/avatar-3-aa5e1437-1772197816974.webp',
  },
];

export const storage = {
  getTasks: (): Task[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  },
  setTasks: (tasks: Task[]) => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : defaultUsers;
  },
  setUsers: (users: User[]) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },
};