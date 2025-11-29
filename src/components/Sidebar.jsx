import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState('assignments');
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'assignments', icon: '📝', label: 'Assignments' },
    { id: 'results', icon: '📊', label: 'Results' },
    { id: 'career', icon: '🎯', label: 'Career' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 lg:block hidden">
      <div className="h-full flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
        </div>
        
        <nav className="flex-1 py-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center px-6 py-4 text-left transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-blue-50 border-r-2 border-blue-600 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
