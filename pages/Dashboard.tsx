import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, CategoryId } from '../types';
import { usePlan } from '../context/PlanContext';

const Dashboard: React.FC = () => {
  const { planData, updatePlan } = usePlan();

  const Editable = ({ 
    catId, 
    field, 
    def, 
    className = "", 
    multiline = false,
    placeholder = ""
  }: { 
    catId: string, 
    field: string, 
    def: string, 
    className?: string, 
    multiline?: boolean,
    placeholder?: string
  }) => {
    // If context has value use it, otherwise use default
    const val = planData[catId]?.[field] ?? def;
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
       updatePlan(catId, field, e.target.value);
    };

    const stopProp = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
    };

    if (multiline) {
      return (
        <textarea 
          value={val} 
          onChange={handleChange}
          onClick={stopProp}
          className={`bg-transparent border-none outline-none resize-none p-0 focus:ring-0 w-full h-full overflow-hidden leading-tight ${className}`}
          placeholder={placeholder}
        />
      );
    }
    return (
      <input 
        type="text" 
        value={val} 
        onChange={handleChange}
        onClick={stopProp}
        className={`bg-transparent border-none outline-none p-0 focus:ring-0 w-full bg-none ${className}`}
        placeholder={placeholder}
      />
    );
  };

  // Helper component for rows
  const RowWrapper: React.FC<{ 
    catId: string; 
    defaultTitle: string; 
    defaultSubtitle?: string; 
    children: React.ReactNode 
  }> = ({ catId, defaultTitle, defaultSubtitle, children }) => {
    return (
      <div className="flex group">
         <Link to={`/plan/${catId}`} className="w-32 flex-shrink-0 flex flex-col items-center justify-center mr-2 border border-gray-300 rounded-2xl px-2 py-2 hover:bg-blue-50 transition cursor-pointer bg-white z-20">
            <div className="font-bold text-sm text-center text-gray-800 w-full">
              <Editable 
                catId={catId} 
                field="dash_row_title" 
                def={defaultTitle} 
                className="text-center font-bold text-gray-800 cursor-text hover:bg-white/50 rounded" 
              />
            </div>
            {defaultSubtitle !== undefined && (
              <div className="text-xs text-center text-gray-500 mt-1 w-full">
                 <Editable 
                    catId={catId} 
                    field="dash_row_subtitle" 
                    def={defaultSubtitle} 
                    className="text-center text-gray-500 text-xs cursor-text hover:bg-white/50 rounded" 
                  />
              </div>
            )}
         </Link>
         <div className="flex-1 relative h-full min-h-[50px] flex items-center">
            {children}
         </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white shadow-sm p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">2026 年度計畫總覽</h2>
        <p className="text-gray-500 mt-2">拾壹物理治療所策略規劃可視化圖表</p>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 overflow-x-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 min-w-[1000px] relative">
          
          {/* Header Grid */}
          <div className="grid grid-cols-12 gap-0 mb-6 border-b-2 border-gray-800 pb-2">
            {/* Process Label Space */}
            <div className="col-span-12 flex">
               <div className="w-32 flex-shrink-0 flex items-end justify-center pb-2 font-bold text-lg border-r-2 border-gray-300 mr-2">
                 Process
               </div>
               
               <div className="flex-1 grid grid-cols-12 gap-0 text-center">
                 {/* Quarters */}
                 <div className="col-span-3 border-r-2 border-gray-300">
                    <div className="font-bold text-lg mb-1">Quarter 1</div>
                    <div className="grid grid-cols-3 text-sm text-gray-600">
                      <span>Jan</span><span>Feb</span><span>Mar</span>
                    </div>
                 </div>
                 <div className="col-span-3 border-r-2 border-gray-300">
                    <div className="font-bold text-lg mb-1">Quarter 2</div>
                    <div className="grid grid-cols-3 text-sm text-gray-600">
                      <span>Apr</span><span>May</span><span>Jun</span>
                    </div>
                 </div>
                 <div className="col-span-3 border-r-2 border-gray-300">
                    <div className="font-bold text-lg mb-1">Quarter 3</div>
                    <div className="grid grid-cols-3 text-sm text-gray-600">
                      <span>Jul</span><span>Aug</span><span>Sep</span>
                    </div>
                 </div>
                 <div className="col-span-3">
                    <div className="font-bold text-lg mb-1">Quarter 4</div>
                    <div className="grid grid-cols-3 text-sm text-gray-600">
                      <span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Background Grid Lines (Absolute) */}
          <div className="absolute top-36 bottom-8 left-[150px] right-8 grid grid-cols-12 gap-0 pointer-events-none z-0">
             {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`h-full border-l border-gray-100 ${i % 3 === 0 ? 'border-l-gray-300' : ''} bg-gray-50/30`}></div>
             ))}
          </div>

          {/* Rows */}
          <div className="space-y-6 relative z-10 pl-2">
            
            {/* Row 1: Beyond x XI */}
            <RowWrapper catId={CategoryId.BEYOND} defaultTitle="Beyond x XI">
              {/* Q1 Item */}
              <div className="absolute left-0 w-[25%] px-1">
                <div className="bg-cyan-300 h-10 rounded-full flex items-center px-4 shadow-sm relative">
                   <div className="font-bold text-gray-800 text-xs md:text-sm whitespace-nowrap w-full">
                     <Editable catId={CategoryId.BEYOND} field="dash_q1" def="季訓練: 認識拾壹" className="text-gray-800 placeholder-gray-600" />
                   </div>
                   <div className="absolute right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border border-cyan-200">
                      <Editable catId={CategoryId.BEYOND} field="dash_q1_idx" def="1/6" className="text-center w-full" />
                   </div>
                </div>
              </div>
              {/* Q2 Item */}
              <div className="absolute left-[25%] w-[25%] px-1">
                <div className="bg-rose-400 h-10 rounded-full flex items-center px-4 shadow-sm relative text-white">
                   <div className="font-bold text-xs md:text-sm whitespace-nowrap w-full">
                     <Editable catId={CategoryId.BEYOND} field="dash_q2" def="季訓練: 重訓常見傷害" className="text-white placeholder-white/70" />
                   </div>
                   <div className="absolute right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border border-rose-200 text-gray-800">
                      <Editable catId={CategoryId.BEYOND} field="dash_q2_idx" def="" className="text-center w-full" />
                   </div>
                </div>
              </div>
               {/* Q3-Q4 Item */}
               <div className="absolute left-[58%] w-[25%] px-1">
                <div className="bg-lime-500 h-10 rounded-full flex items-center px-4 shadow-sm relative text-white">
                   <div className="font-bold text-xs md:text-sm whitespace-nowrap w-full">
                     <Editable catId={CategoryId.BEYOND} field="dash_annual" def="年訓練: 運動醫學" className="text-white placeholder-white/70" />
                   </div>
                   <div className="absolute right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border border-lime-200 text-gray-800">
                      <Editable catId={CategoryId.BEYOND} field="dash_annual_idx" def="" className="text-center w-full" />
                   </div>
                </div>
              </div>
            </RowWrapper>

             {/* Marketing Group Divider */}
             <div className="border-t border-gray-300 my-4 relative">
                <div className="absolute -left-10 top-16 -rotate-90 origin-center text-xl font-bold text-gray-700 tracking-widest">行 銷</div>
             </div>

            {/* Row 2: Vlog */}
            <RowWrapper catId={CategoryId.MKT_VLOG} defaultTitle="每週一支Vlog" defaultSubtitle="其餘影片剪輯">
               <div className="w-full bg-amber-300 h-12 rounded-full flex items-center justify-center shadow-sm px-4">
                  <div className="font-bold text-gray-800 w-full text-center">
                    <Editable catId={CategoryId.MKT_VLOG} field="dash_main" def="視當週主題決定拍攝內容" className="text-center text-gray-800 placeholder-gray-600" />
                  </div>
               </div>
            </RowWrapper>

             {/* Row 3: Interview */}
             <RowWrapper catId={CategoryId.MKT_INTERVIEW} defaultTitle="隔月" defaultSubtitle="訪談影片">
                {/* Jan (Month 1) */}
                <div className="absolute left-0 w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_jan" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
                 {/* Mar (Month 3) */}
                 <div className="absolute left-[16.66%] w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_mar" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
                 {/* May (Month 5) */}
                 <div className="absolute left-[33.32%] w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_may" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
                {/* Jul (Month 7) */}
                 <div className="absolute left-[50%] w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_jul" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
                 {/* Sep (Month 9) */}
                 <div className="absolute left-[66.66%] w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_sep" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
                 {/* Nov (Month 11) */}
                 <div className="absolute left-[83.33%] w-[8.33%] px-1 flex justify-center">
                    <div className="bg-orange-400 text-white font-bold text-xs flex items-center justify-center h-14 w-14 rounded-full shadow-md overflow-hidden p-1">
                        <Editable catId={CategoryId.MKT_INTERVIEW} field="dash_nov" def={"訪談\n影片"} multiline className="text-white text-center leading-tight flex items-center justify-center h-full placeholder-white/70" />
                    </div>
                </div>
             </RowWrapper>

             {/* Row 4: Flat Lay */}
             <RowWrapper catId={CategoryId.MKT_FLATLAY} defaultTitle="每月" defaultSubtitle="一組平面">
                <div className="grid grid-cols-12 gap-1 w-full">
                    {Array.from({length: 12}).map((_, i) => (
                        <div key={i} className="flex justify-center">
                            <div className="bg-purple-300 text-purple-900 font-bold text-xs w-10 h-10 rounded-full flex items-center justify-center shadow-sm overflow-hidden p-0.5">
                                <Editable catId={CategoryId.MKT_FLATLAY} field={`dash_m${i+1}`} def="待定" className="text-center text-[10px] w-full h-full placeholder-purple-700/50" />
                            </div>
                        </div>
                    ))}
                </div>
             </RowWrapper>

              {/* Row 5: Photos */}
              <RowWrapper catId={CategoryId.MKT_PHOTOS} defaultTitle="影像1組" defaultSubtitle="照片2組">
                {/* H1 Activity Record */}
                <div className="absolute left-0 w-[50%] px-1">
                    <div className="bg-lime-300 h-12 rounded-full flex items-center justify-center shadow-sm px-4">
                        <div className="font-bold text-gray-800 w-full text-center">
                           <Editable catId={CategoryId.MKT_PHOTOS} field="dash_h1" def="活動紀錄 (上半年)" className="text-center text-gray-800 placeholder-gray-600" />
                        </div>
                    </div>
                </div>
                 {/* H2 Activity Record */}
                 <div className="absolute left-[50%] w-[50%] px-1">
                    <div className="bg-lime-300 h-12 rounded-full flex items-center justify-center shadow-sm px-4">
                        <div className="font-bold text-gray-800 w-full text-center">
                           <Editable catId={CategoryId.MKT_PHOTOS} field="dash_h2" def="活動紀錄 (下半年)" className="text-center text-gray-800 placeholder-gray-600" />
                        </div>
                    </div>
                </div>
             </RowWrapper>

             {/* Row 6: Direction */}
             <RowWrapper catId={CategoryId.MKT_DIRECTION} defaultTitle="行銷方向">
                 {/* Q1 */}
                <div className="absolute left-0 w-[25%] px-1">
                    <div className="bg-red-500 h-10 rounded-full flex items-center justify-center shadow-sm text-white px-2">
                        <span className="font-bold w-full text-center">
                           <Editable catId={CategoryId.MKT_DIRECTION} field="dash_q1" def="中高齡" className="text-center text-white placeholder-white/70" />
                        </span>
                    </div>
                </div>
                {/* Q2 */}
                <div className="absolute left-[25%] w-[25%] px-1">
                    <div className="bg-purple-500 h-10 rounded-full flex items-center justify-center shadow-sm text-white px-2">
                        <span className="font-bold w-full text-center">
                           <Editable catId={CategoryId.MKT_DIRECTION} field="dash_q2" def="運動愛好者" className="text-center text-white placeholder-white/70" />
                        </span>
                    </div>
                </div>
                 {/* Q3 */}
                 <div className="absolute left-[50%] w-[25%] px-1">
                    <div className="bg-sky-400 h-10 rounded-full flex items-center justify-center shadow-sm text-white px-2">
                        <span className="font-bold w-full text-center">
                           <Editable catId={CategoryId.MKT_DIRECTION} field="dash_q3" def="上班族" className="text-center text-white placeholder-white/70" />
                        </span>
                    </div>
                </div>
                 {/* Q4 */}
                 <div className="absolute left-[75%] w-[25%] px-1">
                    <div className="bg-orange-400 h-10 rounded-full flex items-center justify-center shadow-sm text-white px-2">
                        <span className="font-bold w-full text-center">
                           <Editable catId={CategoryId.MKT_DIRECTION} field="dash_q4" def="家庭主婦" className="text-center text-white placeholder-white/70" />
                        </span>
                    </div>
                </div>
             </RowWrapper>

              {/* Divider */}
             <div className="border-t border-gray-300 my-4"></div>

             {/* Row 7: CS */}
             <RowWrapper catId={CategoryId.CS_INTEGRATION} defaultTitle="客服整合">
                {/* H1 CS */}
                <div className="absolute left-0 w-[50%] px-1 h-12">
                   <div className="w-full h-full bg-sky-400 rounded-full shadow-sm flex items-center justify-center px-4">
                       <span className="font-bold text-white w-full text-center">
                          <Editable catId={CategoryId.CS_INTEGRATION} field="dash_h1" def="Connie 與 Nick 先行上課" className="text-center text-white placeholder-white/70" />
                       </span>
                   </div>
                </div>
                {/* H2 CS */}
                <div className="absolute left-[50%] w-[50%] px-1 h-12">
                   <div className="w-full h-full bg-sky-400 rounded-full shadow-sm flex items-center justify-center px-4">
                       <span className="font-bold text-white w-full text-center">
                          <Editable catId={CategoryId.CS_INTEGRATION} field="dash_h2" def="下半年度客服整合" className="text-center text-white placeholder-white/70" />
                       </span>
                   </div>
                </div>
             </RowWrapper>

             {/* Divider */}
             <div className="border-t border-gray-300 my-4"></div>

             {/* Row 8: Ops */}
             <RowWrapper catId={CategoryId.OPERATIONS} defaultTitle="營運規劃">
                 {/* 5 & 6 */}
                 <div className="absolute left-[16.66%] w-[83.33%] px-1 top-0">
                    <div className="bg-green-500 h-10 rounded-full flex items-center justify-center shadow-sm text-white px-4">
                        <span className="font-bold w-full text-center">
                          <Editable catId={CategoryId.OPERATIONS} field="dash_item1" def="第 5 & 6 位治療師" className="text-center text-white placeholder-white/70" />
                        </span>
                    </div>
                </div>
                 {/* 7 & 8 */}
                 <div className="absolute left-[66.66%] w-[33.33%] px-1 top-12">
                    <div className="bg-cyan-300 h-10 rounded-full flex items-center justify-center shadow-sm text-gray-800 px-4">
                        <span className="font-bold w-full text-center">
                          <Editable catId={CategoryId.OPERATIONS} field="dash_item2" def="第 7 & 8 位治療師" className="text-center text-gray-800 placeholder-gray-600" />
                        </span>
                    </div>
                </div>
                {/* Spacer for double row */}
                <div className="h-20"></div>
             </RowWrapper>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;