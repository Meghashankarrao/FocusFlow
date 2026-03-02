"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, LogOut, Layout, Sparkles, User as UserIcon } from "lucide-react";
import api from "@/lib/api";
import TaskCard from "@/components/TaskCard";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  subTasks: string[];
  userId: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/login");
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchTasks(parsedUser.id);
  }, []);

  const fetchTasks = async (userId: string) => {
    try {
      const res = await api.get(`/tasks/user/${userId}`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/tasks", {
        ...newTask,
        status: "TODO",
        userId: user.id,
        subTasks: []
      });
      setTasks([res.data, ...tasks]);
      setNewTask({ title: "", description: "" });
      setShowAddForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTask = async (updatedTask: Task) => {
    try {
      await api.put(`/tasks/${updatedTask.id}`, updatedTask);
      setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAiGenerate = async (id: string, description: string) => {
    try {
      const res = await api.post("/tasks/generate-subtasks", { description });
      const subTasks = res.data;
      const task = tasks.find(t => t.id === id);
      if (task) {
        const updated = { ...task, subTasks };
        await handleUpdateTask(updated);
      }
    } catch (err) {
      console.error("AI Error:", err);
      alert("Failed to generate sub-tasks. Check backend connection.");
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/30">
            <Layout className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display tracking-tight text-white">FocusFlow</h1>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mt-0.5">AI-Powered Planning</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-sm font-semibold text-white">{user?.username}</span>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Pro Member</span>
          </div>
          <button 
            onClick={logout}
            className="p-3 rounded-full hover:bg-white/5 text-gray-400 hover:text-red-400 transition-all border border-transparent hover:border-red-400/20"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-4xl font-extrabold text-white mb-2 leading-tight">
            Greetings, <span className="gradient-text">{user?.username || "Achiever"}</span>
          </h2>
          <p className="text-gray-400 text-lg">You have {tasks.filter(t => t.status !== "DONE").length} pending tasks for today.</p>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold text-gray-400 uppercase tracking-widest">Active Tasks</h3>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-xl shadow-blue-600/20 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            New Task
          </button>
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <div className="glass rounded-2xl p-6 mb-8 border border-blue-500/30 animate-in fade-in slide-in-from-top-4">
            <h3 className="text-xl font-bold text-white mb-4">Create New Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 px-1">Task Title</label>
                <input 
                  type="text" 
                  placeholder="What needs to be done?" 
                  className="w-full bg-white/5 p-4 rounded-xl border border-white/10 focus:border-blue-500 text-white"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 px-1">Description (for AI Insight)</label>
                <textarea 
                  placeholder="Describe the task for better AI sub-task generation..." 
                  className="w-full bg-white/5 p-4 rounded-xl border border-white/10 focus:border-blue-500 text-white min-h-[100px]"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Add Task
                </button>
                <button 
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-4 bg-white/5 text-gray-400 font-bold rounded-xl hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
              <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layout className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-gray-500 font-medium">No tasks found. Create your first one!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onUpdate={handleUpdateTask} 
                onDelete={handleDeleteTask}
                onAiGenerate={handleAiGenerate}
              />
            ))
          )}
        </div>
      </main>

      {/* Floating AI Decoration */}
      <div className="fixed bottom-8 right-8 pointer-events-none opacity-20 hidden lg:block">
        <Sparkles className="w-32 h-32 text-indigo-500 float-animation" />
      </div>
    </div>
  );
}
