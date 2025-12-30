import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CATEGORIES, QUARTERS, MONTHS_BY_QUARTER, MONTH_NAMES, CategoryId } from '../types';
import { usePlan } from '../context/PlanContext';
import { Calendar, Save } from 'lucide-react';

const CategoryDetail: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { planData, updatePlan } = usePlan();

  const category = CATEGORIES.find(c => c.id === categoryId);

  if (!category) {
    return <Navigate to="/" />;
  }

  const handleInputChange = (timeKey: string, value: string) => {
    updatePlan(category.id, timeKey, value);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white shadow-sm p-6 mb-8 border-b border-gray-200">
        <div className="flex items-center gap-4">
           <div className={`w-3 h-12 rounded-full ${category.color}`}></div>
           <div>
             <h2 className="text-2xl font-bold text-gray-800">{category.label} - 詳細規劃</h2>
             <p className="text-gray-500 text-sm mt-1">2026 年度執行細節 / {category.group || '一般'}</p>
           </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {QUARTERS.map((quarter) => {
            const months = MONTHS_BY_QUARTER[quarter];
            
            return (
              <div key={quarter} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                <div className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
                  <span className="font-bold text-lg">{quarter}</span>
                  <span className="text-xs uppercase tracking-widest opacity-70">Quarterly Plan</span>
                </div>
                
                <div className="p-6 space-y-6">
                  {/* Quarter Overview Input */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                       {quarter} 季度目標
                    </label>
                    <textarea 
                      className="w-full bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-shadow min-h-[80px]"
                      placeholder={`設定 ${category.label} 的 ${quarter} 總體目標...`}
                      value={planData[category.id]?.[quarter] || ''}
                      onChange={(e) => handleInputChange(quarter, e.target.value)}
                    />
                  </div>

                  {/* Monthly Inputs */}
                  <div className="space-y-4">
                    {months.map(month => (
                      <div key={month} className="flex gap-4">
                         <div className="w-16 flex-shrink-0 flex flex-col items-center pt-2">
                            <span className="text-2xl font-bold text-gray-300">{String(month).padStart(2, '0')}</span>
                            <span className="text-xs font-bold text-gray-400 uppercase">{MONTH_NAMES[month]}</span>
                         </div>
                         <div className="flex-1">
                            <div className="relative">
                               <textarea 
                                  className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition-shadow min-h-[60px] resize-y"
                                  placeholder={`${month}月執行細項...`}
                                  value={planData[category.id]?.[`${quarter}-${month}`] || ''}
                                  onChange={(e) => handleInputChange(`${quarter}-${month}`, e.target.value)}
                               />
                               <div className="absolute right-2 bottom-2 pointer-events-none text-gray-300">
                                  <Save size={14} />
                               </div>
                            </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;