import React, { useState } from 'react';
import { ArrowLeft, Plus, Check, Trash2, Calendar, Circle } from 'lucide-react';

interface Task {
    id: number;
    text: string;
    completed: boolean;
    category: string;
}

const TaskDemo: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, text: "Finish portfolio project", completed: true, category: "Work" },
        { id: 2, text: "Buy groceries for the week", completed: false, category: "Personal" },
        { id: 3, text: "Schedule dentist appointment", completed: false, category: "Health" },
    ]);
    const [newTask, setNewTask] = useState("");

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, category: "Personal" }]);
        setNewTask("");
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="min-h-screen bg-[#F3F4F6] text-slate-800 font-sans flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="bg-indigo-600 p-8 text-white relative overflow-hidden shrink-0">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 -translate-y-10"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-x-10 translate-y-10"></div>
                    
                    <button 
                        onClick={onBack} 
                        className="absolute top-6 left-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-sm"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>

                    <div className="mt-8">
                        <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
                        <p className="text-indigo-100 flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> 
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-6 bg-white border-b border-indigo-50">
                    <form onSubmit={addTask} className="relative">
                        <input 
                            type="text" 
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="Add a new task..." 
                            className="w-full bg-slate-50 border border-slate-200 text-slate-700 pl-4 pr-12 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
                        />
                        <button 
                            type="submit"
                            className="absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center shadow-lg shadow-indigo-200"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                {/* Task List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-3">
                    {tasks.length === 0 ? (
                        <div className="h-40 flex flex-col items-center justify-center text-slate-400">
                            <p>No tasks yet. Enjoy your day!</p>
                        </div>
                    ) : (
                        tasks.map(task => (
                            <div 
                                key={task.id} 
                                className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                                    task.completed 
                                    ? 'bg-slate-50 border-slate-100 opacity-75' 
                                    : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                                }`}
                            >
                                <button 
                                    onClick={() => toggleTask(task.id)}
                                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                        task.completed 
                                        ? 'bg-green-500 border-green-500 text-white' 
                                        : 'border-slate-300 text-transparent hover:border-indigo-500'
                                    }`}
                                >
                                    <Check className="w-3.5 h-3.5" />
                                </button>
                                
                                <div className="flex-1 min-w-0">
                                    <p className={`font-medium truncate ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                        {task.text}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-0.5">{task.category}</p>
                                </div>

                                <button 
                                    onClick={() => deleteTask(task.id)}
                                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer Stats */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between text-xs font-medium text-slate-500">
                    <span>{tasks.filter(t => !t.completed).length} tasks remaining</span>
                    <span>{Math.round((tasks.filter(t => t.completed).length / (tasks.length || 1)) * 100)}% done</span>
                </div>
            </div>
        </div>
    );
};

export default TaskDemo;