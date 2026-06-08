import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Tasks({ token }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tasks', config);
      setTasks(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/tasks', { title, description }, config);
      setTitle(''); setDescription('');
      setMessage('Task scheduled perfectly! 🚀');
      setTimeout(() => setMessage(''), 3000);
      fetchTasks();
    } catch (error) {
      setMessage('Failed to build task.');
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: newStatus }, config);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto my-10 px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      
      {/* Create Panel */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:col-span-1 sticky top-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Create Assignment</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <input 
            type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required 
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
          />
          <textarea 
            placeholder="Detailed description..." value={description} onChange={(e) => setDescription(e.target.value)} 
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm min-h-[100px]"
          />
          <button type="submit" className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl transition-all cursor-pointer shadow-md shadow-emerald-50">
            Deploy Task
          </button>
        </form>
        {message && <p className="mt-3 text-xs font-semibold text-center text-emerald-600 bg-emerald-50 p-2 rounded-lg">{message}</p>}
      </div>

      {/* Listing Board */}
      <div className="md:col-span-2 space-y-5">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <h3 className="text-xl font-bold text-gray-800">Operational Board</h3>
          <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">{tasks.length} active</span>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500 font-medium">No active directives found.</p>
            <p className="text-xs text-gray-400 mt-1">Use the creation deck to spawn fresh operations.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {tasks.map(task => (
              <div key={task._id} className={`p-5 rounded-2xl border transition-all duration-300 flex justify-between items-start gap-4 ${task.status === 'completed' ? 'bg-gray-50 border-gray-200 opacity-75' : 'bg-white border-gray-100 shadow-sm hover:shadow-md'}`}>
                <div className="space-y-1">
                  <h4 className={`font-semibold text-base text-gray-900 ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>{task.title}</h4>
                  <p className={`text-sm ${task.status === 'completed' ? 'text-gray-400' : 'text-gray-600'}`}>{task.description}</p>
                  <div className="pt-2">
                    <span className={`inline-flex items-center text-xs font-bold px-2.5 py-0.5 rounded-md ${task.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {task.status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => handleToggleStatus(task._id, task.status)} className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer border transition-all ${task.status === 'completed' ? 'bg-white text-gray-600 hover:bg-gray-100 border-gray-300' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border-indigo-100'}`}>
                    {task.status === 'pending' ? 'Resolve' : 'Reopen'}
                  </button>
                  <button onClick={() => handleDelete(task._id)} className="px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 transition-all">
                    Purge
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Tasks;