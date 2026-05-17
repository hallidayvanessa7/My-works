import React, { useState } from 'react';

const NoteApp = () => {
  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '', category: 'Personal' });

  const categories = ['Work', 'Personal', 'Idea', 'Urgent'];

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return alert("Please fill all fields");
    
    const newNote = { ...formData, id: Date.now() };
    setNotes([newNote, ...notes]);
    setFormData({ title: '', content: '', category: 'Personal' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 border-b border-gray-700 pb-4">The Vault / Notes</h1>

        <form onSubmit={handleSave} className="bg-gray-800 p-6 rounded-xl shadow-lg mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Note Title"
              className="bg-gray-700 border-none rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
            <select 
              className="bg-gray-700 border-none rounded-lg p-3 outline-none"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <textarea
            placeholder="Write your thoughts..."
            rows="4"
            className="w-full bg-gray-700 border-none rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
          />
          <button className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition">
            Save Note
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {notes.map(note => (
            <div 
              key={note.id}
              onClick={() => setActiveNote(note)}
              className="cursor-pointer bg-gray-800 p-5 rounded-lg border-l-4 border-blue-500 hover:scale-[1.02] transition-transform"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">{note.category}</span>
              <h3 className="text-xl font-semibold mt-1">{note.title}</h3>
              <p className="text-gray-400 mt-2 line-clamp-2">{note.content}</p>
            </div>
          ))}
        </div>

        {activeNote && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 max-w-lg w-full p-8 rounded-2xl relative">
              <button 
                onClick={() => setActiveNote(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                ✕
              </button>
              <span className="inline-block px-3 py-1 rounded-full bg-blue-900 text-blue-300 text-sm mb-4">
                {activeNote.category}
              </span>
              <h2 className="text-3xl font-bold mb-4">{activeNote.title}</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {activeNote.content}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteApp;