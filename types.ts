export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export const QUARTERS: Quarter[] = ['Q1', 'Q2', 'Q3', 'Q4'];

export const MONTHS_BY_QUARTER: Record<Quarter, number[]> = {
  'Q1': [1, 2, 3],
  'Q2': [4, 5, 6],
  'Q3': [7, 8, 9],
  'Q4': [10, 11, 12],
};

export const MONTH_NAMES: Record<number, string> = {
  1: 'Jan', 2: 'Feb', 3: 'Mar', 4: 'Apr', 5: 'May', 6: 'Jun',
  7: 'Jul', 8: 'Aug', 9: 'Sep', 10: 'Oct', 11: 'Nov', 12: 'Dec'
};

export enum CategoryId {
  BEYOND = 'beyond',
  MKT_VLOG = 'mkt_vlog',
  MKT_INTERVIEW = 'mkt_interview',
  MKT_FLATLAY = 'mkt_flatlay',
  MKT_PHOTOS = 'mkt_photos',
  MKT_DIRECTION = 'mkt_direction',
  CS_INTEGRATION = 'cs_integration',
  OPERATIONS = 'operations'
}

export interface CategoryDef {
  id: CategoryId;
  label: string;
  group?: string; // e.g., "行銷"
  color: string;
}

export const CATEGORIES: CategoryDef[] = [
  { id: CategoryId.BEYOND, label: 'Beyond x XI 訓練', color: 'bg-emerald-500' },
  { id: CategoryId.MKT_VLOG, label: '每週一支 Vlog', group: '行銷', color: 'bg-amber-300' },
  { id: CategoryId.MKT_INTERVIEW, label: '隔月訪談影片', group: '行銷', color: 'bg-orange-400' },
  { id: CategoryId.MKT_FLATLAY, label: '每月一組平面', group: '行銷', color: 'bg-purple-300' },
  { id: CategoryId.MKT_PHOTOS, label: '影像紀錄/照片', group: '行銷', color: 'bg-lime-400' },
  { id: CategoryId.MKT_DIRECTION, label: '行銷方向 (TA)', group: '行銷', color: 'bg-rose-400' },
  { id: CategoryId.CS_INTEGRATION, label: '客服整合', color: 'bg-sky-400' },
  { id: CategoryId.OPERATIONS, label: '營運規劃', color: 'bg-green-500' },
];

// Data structure for storing user inputs: category -> monthKey (e.g. "2026-1") -> text
export interface PlanData {
  [categoryId: string]: {
    [timeKey: string]: string; 
  };
}