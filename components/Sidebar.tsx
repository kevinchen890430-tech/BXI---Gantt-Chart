import React from 'react';
import { NavLink } from 'react-router-dom';
import { CATEGORIES, CategoryId, CategoryDef } from '../types';
import { LayoutDashboard, Target, Video, Mic, Image, Camera, Users, Settings, Briefcase } from 'lucide-react';

const getIcon = (id: CategoryId) => {
  switch (id) {
    case CategoryId.BEYOND: return <Target size={18} />;
    case CategoryId.MKT_VLOG: return <Video size={18} />;
    case CategoryId.MKT_INTERVIEW: return <Mic size={18} />;
    case CategoryId.MKT_FLATLAY: return <Image size={18} />;
    case CategoryId.MKT_PHOTOS: return <Camera size={18} />;
    case CategoryId.MKT_DIRECTION: return <Users size={18} />;
    case CategoryId.CS_INTEGRATION: return <Settings size={18} />;
    case CategoryId.OPERATIONS: return <Briefcase size={18} />;
    default: return <Target size={18} />;
  }
};

const LinkItem: React.FC<{ cat: CategoryDef }> = ({ cat }) => (
  <NavLink
    to={`/plan/${cat.id}`}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
      }`
    }
  >
    {getIcon(cat.id)}
    <span>{cat.label}</span>
  </NavLink>
);

const Sidebar: React.FC = () => {
  // Group items for rendering
  const marketingItems = CATEGORIES.filter(c => c.group === '行銷');
  const otherItems = CATEGORIES.filter(c => c.group !== '行銷');

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto flex flex-col z-20">
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-serif text-lg">11</span>
          拾壹物理治療所
        </h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">2026 Strategy</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors mb-6 ${
              isActive
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
            }`
          }
        >
          <LayoutDashboard size={18} />
          <span>總覽甘特圖</span>
        </NavLink>

        <div className="px-4 pb-2 pt-4 text-xs font-bold text-gray-400 uppercase">主要項目</div>
        {otherItems.map(cat => <LinkItem key={cat.id} cat={cat} />)}

        <div className="px-4 pb-2 pt-6 text-xs font-bold text-gray-400 uppercase">行銷計畫</div>
        {marketingItems.map(cat => <LinkItem key={cat.id} cat={cat} />)}
      </nav>
      
      <div className="p-4 border-t border-gray-100 text-xs text-gray-400 text-center">
        © 2026 Eleven PT
      </div>
    </div>
  );
};

export default Sidebar;