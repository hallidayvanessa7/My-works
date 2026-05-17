import React, { useState } from 'react';
import SidebarItem from './components/SidebarItem';
import Drawer from './components/Drawer';

const App = () => {
  const [activeSection, setActiveSection] = useState(null);

  const menuItems = [
    { id: 'intro', title: 'Introduction', content: 'Welcome to the documentation...' },
    { id: 'getting-started', title: 'Getting Started', content: 'To get started, install the package via npm...' },
    { id: 'hooks', title: 'Hooks', content: 'Explore the power of React Hooks...' },
    { id: 'examples', title: 'Examples', content: 'Check out these live code samples.' },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="p-6 border-b border-slate-800 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-400">REACT Docs</h1>
        <div className="space-x-6 text-sm">
          <a href="#" className="hover:text-white">Templates</a>
          <a href="#" className="hover:text-white">Resources</a>
          <a href="#" className="hover:text-white">Support</a>
        </div>
      </nav>

      <main className="flex flex-1 relative overflow-hidden">
        {/* Left Sidebar Menu */}
        <div className="w-80 p-8">
          <div className="bg-[#1e293b] rounded-2xl p-4 shadow-xl border border-slate-800">
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.id}
                title={item.title}
                active={activeSection?.id === item.id}
                onClick={() => setActiveSection(item)}
              />
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-12">
          <h2 className="text-4xl font-bold text-white mb-6">Welcome to React Docs!</h2>
          <p className="text-slate-400 max-w-2xl leading-relaxed">
            This is a unique documentation layout. Click the sidebar items to see 
            the detail view slide in from the right, just like in your reference.
          </p>
        </div>

        {/* The Sliding Drawer */}
        <Drawer 
          isOpen={!!activeSection} 
          data={activeSection} 
          onClose={() => setActiveSection(null)} 
        />
      </main>
    </div>
  );
};

export default App;
