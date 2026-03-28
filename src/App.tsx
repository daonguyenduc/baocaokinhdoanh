/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, AreaChart, Area, Legend, LabelList, PieChart, Pie } from 'recharts';
import { Search, ArrowLeft, Globe, Smartphone, BookOpen, FileText, Video, Activity, Users, TrendingUp, TrendingDown, Trophy, ArrowRight, ClipboardCheck, UserCheck, FileCheck, GraduationCap, Building2, CheckCircle2, MapPin, Info, History, Folder, ChevronLeft, ChevronRight, ChevronDown, User, Calendar, X } from 'lucide-react';

// --- Mock Data ---
const GLOBAL_STATS_BY_TIME: Record<string, any> = {
  day: { sodangbo: 145000, hoccungai: 382000, app: 77000 },
  week: { sodangbo: 1254300, hoccungai: 3450200, app: 890150 },
  month: { sodangbo: 5200000, hoccungai: 14500000, app: 3800000 },
  all: { sodangbo: 65000000, hoccungai: 180000000, app: 45000000 },
};

const GLOBAL_TRENDS_BY_TIME: Record<string, any> = {
  day: { 
    sodangbo: { value: 12500, percent: 5.2 }, 
    hoccungai: { value: 35000, percent: 8.1 }, 
    app: { value: -2500, percent: -2.4 } 
  },
  week: { 
    sodangbo: { value: 125000, percent: 12.5 }, 
    hoccungai: { value: 345000, percent: 15.3 }, 
    app: { value: 89000, percent: 10.2 } 
  },
  month: { 
    sodangbo: { value: 520000, percent: 8.4 }, 
    hoccungai: { value: 1450000, percent: 22.1 }, 
    app: { value: 380000, percent: 14.5 } 
  },
  all: { 
    sodangbo: undefined, 
    hoccungai: undefined, 
    app: undefined 
  },
};

const WEEKLY_TRENDS = [
  { name: 'T2', sodangbo: 120000, hoccungai: 350000, app: 80000 },
  { name: 'T3', sodangbo: 135000, hoccungai: 380000, app: 95000 },
  { name: 'T4', sodangbo: 140000, hoccungai: 410000, app: 105000 },
  { name: 'T5', sodangbo: 130000, hoccungai: 390000, app: 90000 },
  { name: 'T6', sodangbo: 150000, hoccungai: 420000, app: 110000 },
  { name: 'T7', sodangbo: 80000, hoccungai: 200000, app: 60000 },
  { name: 'CN', sodangbo: 60000, hoccungai: 150000, app: 50000 },
];

const DAILY_TRENDS = [
  { name: '00:00', sodangbo: 5000, hoccungai: 12000, app: 3000 },
  { name: '04:00', sodangbo: 2000, hoccungai: 5000, app: 1000 },
  { name: '08:00', sodangbo: 45000, hoccungai: 120000, app: 25000 },
  { name: '12:00', sodangbo: 30000, hoccungai: 80000, app: 15000 },
  { name: '16:00', sodangbo: 35000, hoccungai: 95000, app: 20000 },
  { name: '20:00', sodangbo: 25000, hoccungai: 70000, app: 18000 },
];

const MONTHLY_TRENDS = [
  { name: 'Tuần 1', sodangbo: 520000, hoccungai: 1450000, app: 380000 },
  { name: 'Tuần 2', sodangbo: 580000, hoccungai: 1600000, app: 420000 },
  { name: 'Tuần 3', sodangbo: 610000, hoccungai: 1750000, app: 450000 },
  { name: 'Tuần 4', sodangbo: 590000, hoccungai: 1680000, app: 430000 },
];

const ALL_TRENDS = [
  { name: '2023', sodangbo: 15000000, hoccungai: 40000000, app: 10000000 },
  { name: '2024', sodangbo: 20000000, hoccungai: 60000000, app: 15000000 },
  { name: '2025', sodangbo: 25000000, hoccungai: 65000000, app: 18000000 },
  { name: '2026', sodangbo: 5000000, hoccungai: 15000000, app: 2000000 },
];

const TOP_SCHOOLS_BY_TIME: Record<string, any> = {
  day: [
    { name: 'THPT Lê Hồng Phong', logins: 4500 },
    { name: 'THPT Trần Đại Nghĩa', logins: 4200 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 3800 },
    { name: 'THPT Gia Định', logins: 3500 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 3200 },
  ],
  week: [
    { name: 'THPT Lê Hồng Phong', logins: 45000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 42000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 38000 },
    { name: 'THPT Gia Định', logins: 35000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 32000 },
  ],
  month: [
    { name: 'THPT Lê Hồng Phong', logins: 185000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 172000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 168000 },
    { name: 'THPT Gia Định', logins: 155000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 142000 },
  ],
  all: [
    { name: 'THPT Lê Hồng Phong', logins: 2450000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 2320000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 2180000 },
    { name: 'THPT Gia Định', logins: 2050000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 1920000 },
  ],
};

const TOP_SCHOOLS_SODANGBO_BY_TIME: Record<string, any> = {
  day: [
    { name: 'THPT Lê Hồng Phong', logins: 1500 },
    { name: 'THPT Trần Đại Nghĩa', logins: 1400 },
    { name: 'THPT Gia Định', logins: 1200 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 1100 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 1000 },
  ],
  week: [
    { name: 'THPT Lê Hồng Phong', logins: 15000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 14000 },
    { name: 'THPT Gia Định', logins: 12000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 11000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 10000 },
  ],
  month: [
    { name: 'THPT Lê Hồng Phong', logins: 65000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 62000 },
    { name: 'THPT Gia Định', logins: 58000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 55000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 52000 },
  ],
  all: [
    { name: 'THPT Lê Hồng Phong', logins: 850000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 820000 },
    { name: 'THPT Gia Định', logins: 780000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 750000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 720000 },
  ],
};

const TOP_SCHOOLS_HOCCUNGAI_BY_TIME: Record<string, any> = {
  day: [
    { name: 'THPT Lê Hồng Phong', logins: 2500 },
    { name: 'THPT Trần Đại Nghĩa', logins: 2300 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 2100 },
    { name: 'THPT Gia Định', logins: 1900 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 1800 },
  ],
  week: [
    { name: 'THPT Lê Hồng Phong', logins: 25000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 23000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 21000 },
    { name: 'THPT Gia Định', logins: 19000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 18000 },
  ],
  month: [
    { name: 'THPT Lê Hồng Phong', logins: 115000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 108000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 102000 },
    { name: 'THPT Gia Định', logins: 95000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 88000 },
  ],
  all: [
    { name: 'THPT Lê Hồng Phong', logins: 1550000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 1480000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 1420000 },
    { name: 'THPT Gia Định', logins: 1350000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 1280000 },
  ],
};

const TOP_SCHOOLS_APP_BY_TIME: Record<string, any> = {
  day: [
    { name: 'THPT Lê Hồng Phong', logins: 500 },
    { name: 'THPT Trần Đại Nghĩa', logins: 450 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 400 },
    { name: 'THPT Gia Định', logins: 350 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 300 },
  ],
  week: [
    { name: 'THPT Lê Hồng Phong', logins: 5000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 4500 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 4000 },
    { name: 'THPT Gia Định', logins: 3500 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 3000 },
  ],
  month: [
    { name: 'THPT Lê Hồng Phong', logins: 22000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 20000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 18000 },
    { name: 'THPT Gia Định', logins: 16000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 14000 },
  ],
  all: [
    { name: 'THPT Lê Hồng Phong', logins: 320000 },
    { name: 'THPT Trần Đại Nghĩa', logins: 300000 },
    { name: 'THPT Nguyễn Thượng Hiền', logins: 280000 },
    { name: 'THPT Gia Định', logins: 260000 },
    { name: 'THPT Nguyễn T. Minh Khai', logins: 240000 },
  ],
};

const MODULE_STATS_SODANGBO_BY_TIME: Record<string, any> = {
  day: [
    { name: 'Liên kết dữ liệu', value: 45000 },
    { name: 'Phân quyền', value: 12000 },
    { name: 'Sổ đăng bộ học sinh', value: 35000 },
    { name: 'Sổ đăng bộ giáo viên', value: 28000 },
  ],
  week: [
    { name: 'Liên kết dữ liệu', value: 450000 },
    { name: 'Phân quyền', value: 120000 },
    { name: 'Sổ đăng bộ học sinh', value: 350000 },
    { name: 'Sổ đăng bộ giáo viên', value: 280000 },
  ],
  month: [
    { name: 'Liên kết dữ liệu', value: 1850000 },
    { name: 'Phân quyền', value: 520000 },
    { name: 'Sổ đăng bộ học sinh', value: 1450000 },
    { name: 'Sổ đăng bộ giáo viên', value: 1180000 },
  ],
  all: [
    { name: 'Liên kết dữ liệu', value: 24500000 },
    { name: 'Phân quyền', value: 6200000 },
    { name: 'Sổ đăng bộ học sinh', value: 18500000 },
    { name: 'Sổ đăng bộ giáo viên', value: 15800000 },
  ],
};

const MODULE_STATS_HOCCUNGAI_BY_TIME: Record<string, any> = {
  day: [
    { name: 'Quản lý khóa học', value: 120000 },
    { name: 'Kho học liệu', value: 85000 },
    { name: 'Thời khóa biểu', value: 65000 },
    { name: 'Kết quả xếp lớp', value: 45000 },
    { name: 'Hồ sơ điện tử', value: 30000 },
  ],
  week: [
    { name: 'Quản lý khóa học', value: 1200000 },
    { name: 'Kho học liệu', value: 850000 },
    { name: 'Thời khóa biểu', value: 650000 },
    { name: 'Kết quả xếp lớp', value: 450000 },
    { name: 'Hồ sơ điện tử', value: 300000 },
  ],
  month: [
    { name: 'Quản lý khóa học', value: 5200000 },
    { name: 'Kho học liệu', value: 3850000 },
    { name: 'Thời khóa biểu', value: 2650000 },
    { name: 'Kết quả xếp lớp', value: 1850000 },
    { name: 'Hồ sơ điện tử', value: 1300000 },
  ],
  all: [
    { name: 'Quản lý khóa học', value: 65000000 },
    { name: 'Kho học liệu', value: 48500000 },
    { name: 'Thời khóa biểu', value: 36500000 },
    { name: 'Kết quả xếp lớp', value: 24500000 },
    { name: 'Hồ sơ điện tử', value: 18200000 },
  ],
};

const USER_TYPE_STATS_APP_BY_TIME: Record<string, any> = {
  day: [
    { name: 'Học sinh', value: 55, count: 4235 },
    { name: 'Phụ huynh', value: 30, count: 2310 },
    { name: 'Giáo viên', value: 15, count: 1155 },
  ],
  week: [
    { name: 'Học sinh', value: 55, count: 42350 },
    { name: 'Phụ huynh', value: 30, count: 23100 },
    { name: 'Giáo viên', value: 15, count: 11550 },
  ],
  month: [
    { name: 'Học sinh', value: 58, count: 185000 },
    { name: 'Phụ huynh', value: 28, count: 89000 },
    { name: 'Giáo viên', value: 14, count: 45000 },
  ],
  all: [
    { name: 'Học sinh', value: 60, count: 2450000 },
    { name: 'Phụ huynh', value: 25, count: 1020000 },
    { name: 'Giáo viên', value: 15, count: 615000 },
  ],
};

// Generate pseudo-random data based on school code for demo purposes
const getSchoolData = (code: string) => {
  const baseMulti = code.length > 0 ? code.charCodeAt(0) : 10;
  return {
    code: code.toUpperCase(),
    name: `Trường THPT ${code.toUpperCase()}`,
    logins: {
      sodangbo: 1200 * baseMulti,
      hoccungai: 3500 * baseMulti,
      app: 800 * baseMulti,
    },
    content: {
      materials: 45 * baseMulti,
      lms: 12 * baseMulti,
      approvedMaterials: 30 * baseMulti,
    },
    attendance: {
      students: 1500 * baseMulti,
      studentsRecognized: 950,
      studentsTotal: 1088,
      teachers: 120 * baseMulti,
      teachersRecognized: 4,
      teachersTotal: 54,
      classes: 30,
    },
    modules: [
      { name: 'Sổ ghi điểm', value: 450 * baseMulti },
      { name: 'Sổ chủ nhiệm', value: 380 * baseMulti },
      { name: 'Sổ đăng bộ', value: 320 * baseMulti },
      { name: 'Thời khóa biểu', value: 250 * baseMulti },
      { name: 'Quản lý khóa học', value: 180 * baseMulti },
      { name: 'Hồ sơ điện tử', value: 120 * baseMulti },
    ]
  };
};

const CHART_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

// --- Components ---

const MetricCard = ({ title, value, trend, icon, colorClass, isSelected, onClick }: { title: string, value: number, trend?: { value: number, percent: number }, icon: React.ReactNode, colorClass: string, isSelected?: boolean, onClick?: () => void }) => (
  <div 
    className={`p-4 sm:p-6 rounded-2xl border ${isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-slate-200'} shadow-sm bg-white flex flex-col transition-all duration-200 ${onClick ? 'cursor-pointer hover:-translate-y-1 hover:shadow-md' : ''}`}
    onClick={onClick}
  >
    <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
      <div className={`p-3 sm:p-4 rounded-xl ${colorClass} shrink-0`}>
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6 sm:w-8 sm:h-8' })}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs sm:text-sm font-medium text-slate-500 mb-0.5 sm:mb-1 truncate">{title}</p>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-2xl sm:text-3xl font-bold text-slate-800">{value.toLocaleString('vi-VN')}</p>
          {trend && (
            <div className={`flex items-center text-xs sm:text-sm font-medium ${trend.value >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {trend.value >= 0 ? <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5" /> : <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5" />}
              <span>{trend.value > 0 ? '+' : ''}{trend.value.toLocaleString('vi-VN')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
    {onClick && (
      <div className="mt-auto pt-3 sm:pt-4 border-t border-slate-100 flex justify-end">
        <span className={`text-xs sm:text-sm font-medium flex items-center gap-1 ${isSelected ? 'text-blue-600' : 'text-slate-400 hover:text-blue-600'}`}>
          Xem chi tiết <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
        </span>
      </div>
    )}
  </div>
);

const StatCard = ({ title, value, icon, subtitle }: { title: string, value: number | string, icon?: React.ReactNode, subtitle?: string }) => (
  <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3 sm:gap-4">
    {icon && (
      <div className="p-2 sm:p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5 sm:w-6 sm:h-6' })}
      </div>
    )}
    <div className="min-w-0">
      <p className="text-xs sm:text-sm text-slate-500 font-medium mb-0.5 truncate">{title}</p>
      <p className="text-xl sm:text-2xl font-bold text-blue-700 truncate">{typeof value === 'number' ? value.toLocaleString('vi-VN') : value}</p>
      {subtitle && <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">{subtitle}</p>}
    </div>
  </div>
);

// --- Pages ---

const OverviewDashboard = ({ schoolCode, setSchoolCode, onSearch }: any) => {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month' | 'all'>('week');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [educationLevel, setEducationLevel] = useState<'all' | 'mamnon' | 'tieuhoc' | 'thcs' | 'thpt'>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'sodangbo' | 'hoccungai' | 'app'>('all');
  const specificChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    const formatDate = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    if (timeRange === 'day') {
      setStartDate(formatDate(today));
      setEndDate(formatDate(today));
    } else if (timeRange === 'week') {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1)); // Monday
      setStartDate(formatDate(startOfWeek));
      setEndDate(formatDate(today));
    } else if (timeRange === 'month') {
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      setStartDate(formatDate(startOfMonth));
      setEndDate(formatDate(today));
    }
  }, [timeRange]);

  useEffect(() => {
    if (selectedPlatform !== 'all') {
      // Use a small timeout to allow the DOM to render the new chart before scrolling
      setTimeout(() => {
        specificChartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [selectedPlatform]);

  const getChartData = () => {
    let baseData;
    switch (timeRange) {
      case 'day': baseData = DAILY_TRENDS; break;
      case 'month': baseData = MONTHLY_TRENDS; break;
      case 'all': baseData = ALL_TRENDS; break;
      case 'week':
      default: baseData = WEEKLY_TRENDS; break;
    }
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return baseData.map((item: any) => ({ 
      ...item, 
      sodangbo: Math.round(item.sodangbo * multiplier),
      hoccungai: Math.round(item.hoccungai * multiplier),
      app: Math.round(item.app * multiplier)
    }));
  };

  const getGlobalStat = (platform: 'sodangbo' | 'hoccungai' | 'app') => {
    const baseValue = GLOBAL_STATS_BY_TIME[timeRange][platform];
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return Math.round(baseValue * multiplier);
  };

  const getGlobalTrend = (platform: 'sodangbo' | 'hoccungai' | 'app') => {
    const baseTrend = GLOBAL_TRENDS_BY_TIME[timeRange][platform];
    if (!baseTrend) return undefined;
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return {
      ...baseTrend,
      value: Math.round(baseTrend.value * multiplier)
    };
  };

  const getTimeText = () => {
    switch (timeRange) {
      case 'day': return '(Hôm nay)';
      case 'week': return '(Tuần này)';
      case 'month': return '(Tháng này)';
      case 'all': 
        if (startDate && endDate) {
          const startStr = new Date(startDate).toLocaleDateString('vi-VN');
          const endStr = new Date(endDate).toLocaleDateString('vi-VN');
          return `(Từ ${startStr} đến ${endStr})`;
        }
        return '(Tất cả)';
      default: return '';
    }
  };

  const getPlatformText = () => {
    switch (selectedPlatform) {
      case 'sodangbo': return 'Sổ đăng bộ';
      case 'hoccungai': return 'hoccungai.vn';
      case 'app': return 'App Mobile';
      default: return '';
    }
  };

  const getEduLevelText = () => {
    switch (educationLevel) {
      case 'mamnon': return 'Mầm non';
      case 'tieuhoc': return 'Tiểu học';
      case 'thcs': return 'THCS';
      case 'thpt': return 'THPT';
      default: return '';
    }
  };

  const getChartTitle = () => {
    const platform = getPlatformText();
    const edu = getEduLevelText();
    const time = getTimeText();
    let title = `Xu hướng đăng nhập`;
    if (platform) title += ` (${platform})`;
    return `${title}${edu || time ? ' - ' : ''}${edu}${edu && time ? ' ' : ''}${time}`;
  };

  const getTopSchoolsTitle = () => {
    const platform = getPlatformText();
    const edu = getEduLevelText();
    const time = getTimeText();
    let title = `Top trường truy cập nhiều nhất`;
    if (platform) title += ` (${platform})`;
    return `${title}${edu || time ? ' - ' : ''}${edu}${edu && time ? ' ' : ''}${time}`;
  };

  const getTopSchoolsData = () => {
    let baseData;
    switch (selectedPlatform) {
      case 'sodangbo': baseData = TOP_SCHOOLS_SODANGBO_BY_TIME[timeRange]; break;
      case 'hoccungai': baseData = TOP_SCHOOLS_HOCCUNGAI_BY_TIME[timeRange]; break;
      case 'app': baseData = TOP_SCHOOLS_APP_BY_TIME[timeRange]; break;
      default: baseData = TOP_SCHOOLS_BY_TIME[timeRange]; break;
    }
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return baseData.map((item: any) => ({ ...item, logins: Math.round(item.logins * multiplier) }));
  };

  const getModuleStatsSoDangBo = () => {
    const baseData = MODULE_STATS_SODANGBO_BY_TIME[timeRange];
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return baseData.map((item: any) => ({ ...item, value: Math.round(item.value * multiplier) }));
  };

  const getModuleStatsHocCungAi = () => {
    const baseData = MODULE_STATS_HOCCUNGAI_BY_TIME[timeRange];
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return baseData.map((item: any) => ({ ...item, value: Math.round(item.value * multiplier) }));
  };

  const getUserTypeStatsApp = () => {
    const baseData = USER_TYPE_STATS_APP_BY_TIME[timeRange];
    const multiplier = educationLevel === 'all' ? 1 : (educationLevel === 'thpt' ? 0.4 : (educationLevel === 'thcs' ? 0.3 : 0.15));
    return baseData.map((item: any) => ({ ...item, count: Math.round(item.count * multiplier) }));
  };

  const getSpecificChartTitle = (baseTitle: string) => {
    const edu = getEduLevelText();
    const time = getTimeText();
    return `${baseTitle}${edu || time ? ' - ' : ''}${edu}${edu && time ? ' ' : ''}${time}`;
  };

  const handlePlatformClick = (platform: 'sodangbo' | 'hoccungai' | 'app') => {
    if (selectedPlatform === platform) {
      setSelectedPlatform('all');
    } else {
      setSelectedPlatform(platform);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-md py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-200 hidden sm:block" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Hệ Thống Báo Cáo Giáo Dục</h1>
              <p className="text-blue-100 mt-1 text-xs sm:text-sm">Tổng quan lưu lượng truy cập toàn hệ thống</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Top Bar with Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 sm:mb-8 gap-4 bg-white p-4 sm:p-5 rounded-2xl border-2 border-blue-500 shadow-md">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-800 truncate">Tra cứu dữ liệu trường học</h2>
            <p className="text-xs sm:text-sm text-slate-500 truncate">Nhập mã trường để xem báo cáo chi tiết</p>
          </div>
          
          <form onSubmit={onSearch} className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <div className="relative flex-1 md:flex-none">
              <Search className="w-4 h-4 sm:w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                className="block w-full md:w-80 lg:w-96 pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 placeholder-slate-400 transition-colors text-sm"
                placeholder="Nhập mã trường (VD: THPT01)..."
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-5 py-2 sm:py-2.5 border border-transparent text-sm font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm whitespace-nowrap"
            >
              Xem chi tiết
            </button>
          </form>
        </div>

        {/* Global Metrics Header & Toggle */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-800 uppercase tracking-wide">Tổng quan truy cập</h2>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 w-full sm:w-auto">
              <div className="col-span-2 flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    disabled={timeRange !== 'all'}
                    className="pl-9 pr-3 py-2 bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
                <span className="text-slate-400">-</span>
                <div className="relative flex-1 sm:flex-none">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    disabled={timeRange !== 'all'}
                    className="pl-9 pr-3 py-2 bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
              </div>
              
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-auto p-2 sm:p-2.5 shadow-sm"
              >
                <option value="day">Hôm nay</option>
                <option value="week">Tuần này</option>
                <option value="month">Tháng này</option>
                <option value="all">Tất cả</option>
              </select>

              <select
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value as any)}
                className="bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 sm:p-2.5 shadow-sm"
              >
                <option value="all">Tất cả cấp học</option>
                <option value="mamnon">Mầm non</option>
                <option value="tieuhoc">Tiểu học</option>
                <option value="thcs">THCS</option>
                <option value="thpt">THPT</option>
              </select>
            </div>
          </div>
        </div>

        {/* Global Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard 
            title="Sổ đăng bộ (sodangbo.hcm.edu.vn)" 
            value={getGlobalStat('sodangbo')} 
            trend={getGlobalTrend('sodangbo')}
            icon={<BookOpen className="w-8 h-8 text-blue-600" />} 
            colorClass="bg-blue-50"
            isSelected={selectedPlatform === 'sodangbo'}
            onClick={() => handlePlatformClick('sodangbo')}
          />
          <MetricCard 
            title="Hệ thống Web (hoccungai.vn)" 
            value={getGlobalStat('hoccungai')} 
            trend={getGlobalTrend('hoccungai')}
            icon={<Globe className="w-8 h-8 text-indigo-600" />} 
            colorClass="bg-indigo-50"
            isSelected={selectedPlatform === 'hoccungai'}
            onClick={() => handlePlatformClick('hoccungai')}
          />
          <MetricCard 
            title="Ứng dụng Di động (App hoccungai)" 
            value={getGlobalStat('app')} 
            trend={getGlobalTrend('app')}
            icon={<Smartphone className="w-8 h-8 text-sky-600" />} 
            colorClass="bg-sky-50"
            isSelected={selectedPlatform === 'app'}
            onClick={() => handlePlatformClick('app')}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Trend Chart */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-4">
              <h2 className="text-base sm:text-lg font-semibold text-slate-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                {getChartTitle()}
              </h2>
            </div>
            <div className="h-[250px] sm:h-[300px] w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData()} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [value.toLocaleString('vi-VN'), undefined]}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  {(selectedPlatform === 'all' || selectedPlatform === 'hoccungai') && (
                    <Line type="monotone" dataKey="hoccungai" name="hoccungai.vn" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  )}
                  {(selectedPlatform === 'all' || selectedPlatform === 'sodangbo') && (
                    <Line type="monotone" dataKey="sodangbo" name="Sổ đăng bộ" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  )}
                  {(selectedPlatform === 'all' || selectedPlatform === 'app') && (
                    <Line type="monotone" dataKey="app" name="App Mobile" stroke="#0284c7" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Schools Chart */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <h2 className="text-base sm:text-lg font-semibold text-slate-800 mb-4 sm:mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              {getTopSchoolsTitle()}
            </h2>
            <div className="h-[300px] sm:h-[400px] w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getTopSchoolsData()} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                  <XAxis type="number" tick={{fill: '#64748b', fontSize: 10}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                  <YAxis dataKey="name" type="category" tick={{fill: '#475569', fontSize: 10, fontWeight: 500}} axisLine={false} tickLine={false} width={100} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [value.toLocaleString('vi-VN') + ' lượt', 'Truy cập']}
                  />
                  <Bar dataKey="logins" name="Lượt truy cập" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                    <LabelList 
                      dataKey="logins" 
                      position="right" 
                      fill="#64748b" 
                      fontSize={12} 
                      fontWeight={500}
                      formatter={(value: number) => value.toLocaleString('vi-VN')} 
                    />
                    {getTopSchoolsData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Specific Platform Chart */}
        {selectedPlatform !== 'all' && (
          <div ref={specificChartRef} className="mt-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            {selectedPlatform === 'sodangbo' && (
              <>
                <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-600" />
                  {getSpecificChartTitle('Số lượng truy cập theo Module (Sổ đăng bộ)')}
                </h2>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getModuleStatsSoDangBo()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                      <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: number) => [value.toLocaleString('vi-VN') + ' lượt', 'Truy cập']}
                      />
                      <Bar dataKey="value" name="Lượt truy cập" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" fill="#64748b" fontSize={12} fontWeight={500} formatter={(value: number) => value.toLocaleString('vi-VN')} />
                        {getModuleStatsSoDangBo().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
            
            {selectedPlatform === 'hoccungai' && (
              <>
                <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  {getSpecificChartTitle('Top Module truy cập nhiều nhất (hoccungai.vn)')}
                </h2>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getModuleStatsHocCungAi()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                      <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: number) => [value.toLocaleString('vi-VN') + ' lượt', 'Truy cập']}
                      />
                      <Bar dataKey="value" name="Lượt truy cập" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" fill="#64748b" fontSize={12} fontWeight={500} formatter={(value: number) => value.toLocaleString('vi-VN')} />
                        {getModuleStatsHocCungAi().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {selectedPlatform === 'app' && (
              <>
                <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                  <Users className="w-5 h-5 text-sky-600" />
                  {getSpecificChartTitle('Thống kê đăng nhập theo tài khoản (App Mobile)')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[300px]">
                  {/* Pie Chart */}
                  <div className="flex justify-center h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getUserTypeStatsApp()}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                        >
                          {getUserTypeStatsApp().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          formatter={(value: number) => [`${value}%`, 'Tỷ lệ']}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Bar Chart */}
                  <div className="h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getUserTypeStatsApp()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          formatter={(value: number, name: string, props: any) => [props.payload.count.toLocaleString('vi-VN') + ' lượt', 'Số lượng']}
                        />
                        <Bar dataKey="count" name="Số lượng truy cập" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40}>
                          <LabelList dataKey="count" position="top" fill="#64748b" fontSize={12} fontWeight={500} formatter={(value: number) => value.toLocaleString('vi-VN')} />
                          {getUserTypeStatsApp().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

      </main>
    </div>
  );
};

const DetailDashboard = ({ code, onBack }: { code: string, onBack: () => void }) => {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month' | 'all'>('week');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [expandedGrades, setExpandedGrades] = useState<Record<string, boolean>>({
    'Khối 12': false,
    'Khối 11': false,
    'Khối 10': false,
  });

  useEffect(() => {
    const today = new Date();
    const formatDate = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    if (timeRange === 'day') {
      setStartDate(formatDate(today));
      setEndDate(formatDate(today));
    } else if (timeRange === 'week') {
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1)); // Monday
      setStartDate(formatDate(startOfWeek));
      setEndDate(formatDate(today));
    } else if (timeRange === 'month') {
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      setStartDate(formatDate(startOfMonth));
      setEndDate(formatDate(today));
    }
  }, [timeRange]);

  const adjustDate = (days: number) => {
    const current = new Date(attendanceDate);
    current.setDate(current.getDate() + days);
    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, '0');
    const day = String(current.getDate()).padStart(2, '0');
    setAttendanceDate(`${year}-${month}-${day}`);
  };

  const toggleGrade = (grade: string) => {
    setExpandedGrades(prev => ({
      ...prev,
      [grade]: !prev[grade]
    }));
  };

  const baseData = getSchoolData(code);
  
  // Scale data based on time range for demo purposes
  const timeMultipliers = {
    day: 0.15,
    week: 1,
    month: 4.2,
    all: 52
  };
  
  let multiplier = timeMultipliers[timeRange];
  if (timeRange === 'all' && startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      multiplier = diffDays / 7; // Base is week = 1
    }
  }

  const getTimeText = () => {
    switch (timeRange) {
      case 'day': return '(Hôm nay)';
      case 'week': return '(Tuần này)';
      case 'month': return '(Tháng này)';
      case 'all': 
        if (startDate && endDate) {
          const startStr = new Date(startDate).toLocaleDateString('vi-VN');
          const endStr = new Date(endDate).toLocaleDateString('vi-VN');
          return `(Từ ${startStr} đến ${endStr})`;
        }
        return '(Tất cả)';
      default: return '';
    }
  };
  
  const getAttendanceHistoryData = () => {
    switch(timeRange) {
      case 'day':
        return [
          { time: '07:00', students: 100, teachers: 10 },
          { time: '08:00', students: 850, teachers: 45 },
          { time: '09:00', students: 920, teachers: 50 },
          { time: '10:00', students: 940, teachers: 52 },
          { time: '11:00', students: 950, teachers: 54 },
        ];
      case 'week':
        return [
          { time: 'T2', students: 950, teachers: 54 },
          { time: 'T3', students: 945, teachers: 53 },
          { time: 'T4', students: 960, teachers: 54 },
          { time: 'T5', students: 955, teachers: 54 },
          { time: 'T6', students: 940, teachers: 52 },
          { time: 'T7', students: 400, teachers: 20 },
          { time: 'CN', students: 0, teachers: 0 },
        ];
      case 'month':
        return [
          { time: 'Tuần 1', students: 4500, teachers: 250 },
          { time: 'Tuần 2', students: 4600, teachers: 260 },
          { time: 'Tuần 3', students: 4550, teachers: 255 },
          { time: 'Tuần 4', students: 4700, teachers: 265 },
        ];
      case 'all':
      default:
        return [
          { time: 'T1', students: 18000, teachers: 1000 },
          { time: 'T2', students: 18500, teachers: 1050 },
          { time: 'T3', students: 19000, teachers: 1100 },
          { time: 'T4', students: 18800, teachers: 1080 },
          { time: 'T5', students: 19200, teachers: 1120 },
        ];
    }
  };

  const getAttendanceForDate = (dateStr: string) => {
    // For demo, use the date string to seed some values
    const seed = dateStr.split('-').reduce((acc, val) => acc + parseInt(val), 0);
    const studentsTotal = baseData.attendance.studentsTotal;
    const teachersTotal = baseData.attendance.teachersTotal;
    
    // Vary the recognized count based on the date seed
    const studentsRecognized = Math.min(studentsTotal, Math.round(studentsTotal * (0.8 + (seed % 20) / 100)));
    const teachersRecognized = Math.min(teachersTotal, Math.round(teachersTotal * (0.7 + (seed % 30) / 100)));
    
    return {
      ...baseData.attendance,
      studentsRecognized,
      teachersRecognized
    };
  };

  const currentAttendance = getAttendanceForDate(attendanceDate);

  const data = {
    ...baseData,
    attendance: currentAttendance,
    logins: {
      sodangbo: Math.round(baseData.logins.sodangbo * multiplier),
      hoccungai: Math.round(baseData.logins.hoccungai * multiplier),
      app: Math.round(baseData.logins.app * multiplier),
    },
    content: {
      materials: Math.round(baseData.content.materials * multiplier),
      lms: Math.round(baseData.content.lms * multiplier),
      approvedMaterials: Math.round(baseData.content.approvedMaterials * multiplier),
    },
    modules: baseData.modules.map(m => ({ ...m, value: Math.round(m.value * multiplier) }))
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:h-16 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
            <button 
              onClick={onBack}
              className="p-1.5 sm:p-2 -ml-1 sm:-ml-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors flex items-center gap-1 sm:gap-2"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 h-5" />
              <span className="font-medium text-xs sm:text-sm hidden xs:inline">Quay lại</span>
            </button>
            <div className="h-5 sm:h-6 w-px bg-slate-300 hidden xs:block"></div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-bold text-slate-800 leading-tight truncate">{data.name}</h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-mono truncate">Mã: {data.code}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex-1 flex items-center gap-1 sm:gap-2">
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={timeRange !== 'all'}
                className="flex-1 bg-white border border-slate-300 text-slate-700 text-[10px] sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1.5 sm:p-2 shadow-sm disabled:bg-slate-50 disabled:text-slate-400"
              />
              <span className="text-slate-400 text-xs">-</span>
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={timeRange !== 'all'}
                className="flex-1 bg-white border border-slate-300 text-slate-700 text-[10px] sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1.5 sm:p-2 shadow-sm disabled:bg-slate-50 disabled:text-slate-400"
              />
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="bg-white border border-slate-300 text-slate-700 text-[10px] sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-20 sm:w-32 p-1.5 sm:p-2 shadow-sm"
            >
              <option value="day">Hôm nay</option>
              <option value="week">Tuần này</option>
              <option value="month">Tháng này</option>
              <option value="all">Tất cả</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Section 1: Login Stats */}
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Thống kê đăng nhập
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard title="Web (hoccungai.vn)" value={data.logins.hoccungai} icon={<Globe className="w-6 h-6" />} />
            <StatCard title="Sổ đăng bộ" value={data.logins.sodangbo} icon={<BookOpen className="w-6 h-6" />} />
            <StatCard title="App Mobile" value={data.logins.app} icon={<Smartphone className="w-6 h-6" />} />
          </div>
        </section>

        {/* Section 4: Attendance Stats (Pie Charts) */}
        <section>
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-emerald-600" />
            Thống kê điểm danh
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-6">
              {/* Date Picker for Attendance Card */}
              <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">Chọn ngày điểm danh</span>
                <div className="flex items-center justify-between bg-slate-50 rounded-xl p-1.5">
                  <button 
                    onClick={() => adjustDate(-1)}
                    className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-blue-600 transition-all"
                    title="Ngày trước"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <input 
                      type="date" 
                      className="bg-transparent border-none text-slate-700 text-sm font-bold focus:ring-0 p-0 cursor-pointer"
                      value={attendanceDate}
                      onChange={(e) => setAttendanceDate(e.target.value)}
                    />
                  </div>

                  <button 
                    onClick={() => adjustDate(1)}
                    className="p-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-blue-600 transition-all"
                    title="Ngày sau"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Students Attendance */}
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 relative flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Đã nhận diện', value: data.attendance.studentsRecognized },
                          { name: 'Chưa nhận diện', value: data.attendance.studentsTotal - data.attendance.studentsRecognized }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={28}
                        outerRadius={36}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#f1f5f9" />
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [value.toLocaleString('vi-VN'), 'Học sinh']}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px', padding: '4px 8px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-sm font-bold text-slate-800">
                      {Math.round((data.attendance.studentsRecognized / data.attendance.studentsTotal) * 100)}%
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-1">Học sinh đã điểm danh</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-emerald-600">{data.attendance.studentsRecognized.toLocaleString('vi-VN')}</span>
                    <span className="text-sm text-slate-400">/ {data.attendance.studentsTotal.toLocaleString('vi-VN')}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Học sinh nhận diện</p>
                </div>
              </div>

              {/* Teachers Attendance */}
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 relative flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Đã nhận diện', value: data.attendance.teachersRecognized },
                          { name: 'Chưa nhận diện', value: data.attendance.teachersTotal - data.attendance.teachersRecognized }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={28}
                        outerRadius={36}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill="#3b82f6" />
                        <Cell fill="#f1f5f9" />
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [value.toLocaleString('vi-VN'), 'Giáo viên']}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px', padding: '4px 8px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-sm font-bold text-slate-800">
                      {Math.round((data.attendance.teachersRecognized / data.attendance.teachersTotal) * 100)}%
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-500 mb-1">Giáo viên đã điểm danh</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-blue-600">{data.attendance.teachersRecognized.toLocaleString('vi-VN')}</span>
                    <span className="text-sm text-slate-400">/ {data.attendance.teachersTotal.toLocaleString('vi-VN')}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Giáo viên nhận diện</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
              <h3 className="text-sm font-medium text-slate-500 mb-4">Biểu đồ điểm danh</h3>
              <div className="flex-1 min-h-[250px] sm:min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={getAttendanceHistoryData()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <defs>
                      <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorTeachers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Area type="monotone" name="Học sinh" dataKey="students" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
                    <Area type="monotone" name="Giáo viên" dataKey="teachers" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTeachers)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section 2: Content Production */}
          <section className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Sản xuất nội dung số
            </h2>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="p-4 bg-indigo-50 rounded-xl">
                <BookOpen className="w-7 h-7 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Học liệu số đã tạo</p>
                <p className="text-3xl font-bold text-slate-800">{data.content.materials.toLocaleString('vi-VN')}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="p-4 bg-sky-50 rounded-xl">
                <Video className="w-7 h-7 text-sky-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Bài giảng LMS đã tạo</p>
                <p className="text-3xl font-bold text-slate-800">{data.content.lms.toLocaleString('vi-VN')}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="p-4 bg-emerald-50 rounded-xl">
                <FileCheck className="w-7 h-7 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Học liệu đã được duyệt</p>
                <p className="text-3xl font-bold text-slate-800">{data.content.approvedMaterials.toLocaleString('vi-VN')}</p>
              </div>
            </div>
          </section>

          {/* Section 3: Usage Behavior Chart */}
          <section className="lg:col-span-2 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                Hành vi sử dụng: Module phổ biến
              </h2>
              <span className="text-sm text-slate-500 italic">(Đơn vị: lượt truy cập)</span>
            </div>
            <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm flex-1 min-h-[300px] sm:min-h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.modules}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    type="number" 
                    tick={{fill: '#64748b', fontSize: 10}} 
                    axisLine={false} 
                    tickLine={false} 
                  />
                  <YAxis dataKey="name" type="category" tick={{fill: '#475569', fontSize: 11, fontWeight: 500}} axisLine={false} tickLine={false} width={130} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [value.toLocaleString('vi-VN') + ' lượt', 'Sử dụng']}
                  />
                  <Bar dataKey="value" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={32}>
                    <LabelList 
                      dataKey="value" 
                      position="right" 
                      fill="#64748b" 
                      fontSize={12} 
                      fontWeight={500}
                      formatter={(value: number) => value.toLocaleString('vi-VN')} 
                    />
                    {data.modules.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Section 5: Class Placement Results */}
        <section className="space-y-6">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-blue-600" />
            Kết quả xếp lớp
          </h2>
          {/* Summary Card */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            
            {/* Top Stats & Search */}
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center p-4 border border-slate-200 rounded-xl border-l-4 border-l-blue-500 bg-white">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white p-3.5 rounded-xl shadow-sm">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Tổng số lớp</p>
                    <p className="text-3xl font-bold text-slate-800 leading-none">10</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-600 text-white p-3.5 rounded-xl shadow-sm">
                    <Users className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Tổng học sinh</p>
                    <p className="text-3xl font-bold text-slate-800 leading-none">298</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 w-full relative ml-0 md:ml-4">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                  placeholder="Tìm học sinh theo tên/ Mã định danh cá nhân"
                />
              </div>
            </div>

            {/* Middle Filters */}
            <div className="flex flex-wrap items-center gap-3 p-4 border border-slate-200 rounded-xl bg-white">
              <div className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2.5 rounded-lg font-semibold text-sm">
                <Building2 className="w-4 h-4" />
                CHỌN CƠ SỞ:
              </div>
              <button className="flex items-center gap-2 bg-[#db4a4a] hover:bg-red-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
                Tất cả cơ sở
              </button>
              <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors">
                <MapPin className="w-4 h-4 text-slate-400" />
                Cơ sở 1 (Quận 1)
              </button>
              <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors">
                <MapPin className="w-4 h-4 text-slate-400" />
                Cơ sở 2 (Quận 3)
              </button>
              <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors">
                <MapPin className="w-4 h-4 text-slate-400" />
                Cơ sở 3 (Quận 7)
              </button>
            </div>

            {/* Bottom Warning */}
            <div className="bg-[#fff8f3] border border-[#fbd3b6] border-l-4 border-l-[#e86e1c] p-3.5 rounded-lg flex items-start gap-3">
              <div className="bg-[#e86e1c] rounded-full p-0.5 mt-0.5 flex-shrink-0">
                 <Info className="w-3.5 h-3.5 text-white" />
              </div>
              <p className="text-sm text-[#a34b0e]">
                <span className="font-semibold">Lưu ý:</span> Dữ liệu được đồng bộ từ CSDL Ngành, nhà trường có thể rà soát lại thông tin học sinh các lớp để đảm bảo thông tin được đầy đủ.
              </p>
            </div>
          </div>

          {/* Class List Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-slate-800">Danh sách xếp lớp</h2>
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">
                  10 LỚP
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowHistoryModal(true)}
                  className="flex items-center gap-2 text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-blue-100"
                >
                  <History className="w-4 h-4" />
                  Lịch sử xếp lớp
                </button>
                <span className="text-sm text-slate-500 italic">
                  Cập nhật: 15/05/2024 08:30
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { 
                  grade: 'Khối 12', 
                  classes: 2,
                  classList: [
                    { name: 'Lớp 12C1', branch: 'Cơ sở 1 (Quận 1)', type: 'Lớp học 11 buổi/tuần', teacher: 'Bùi Xuân Phát', students: 30 },
                    { name: 'Lớp 12C2', branch: 'Cơ sở 3 (Quận 7)', type: 'Lớp học 6-8 buổi/tuần', teacher: 'Đỗ Ngọc Trâm', students: 30 },
                  ]
                },
                { 
                  grade: 'Khối 11', 
                  classes: 2,
                  classList: [
                    { name: 'Lớp 11B1', branch: 'Cơ sở 1 (Quận 1)', type: 'Lớp Bán Trú', teacher: 'Vũ Thị Lan', students: 31 },
                    { name: 'Lớp 11B2', branch: 'Cơ sở 2 (Quận 3)', type: 'Lớp có HS khuyết tật học hòa nhập', teacher: 'Ngô Trọng Tuấn', students: 29 },
                  ]
                },
                { 
                  grade: 'Khối 10', 
                  classes: 6,
                  classList: [
                    { name: 'Lớp 10A1', branch: 'Cơ sở 1 (Quận 1)', type: 'Lớp có HS khuyết tật học hòa nhập', teacher: 'Nguyễn Thị Mai', students: 30 },
                    { name: 'Lớp 10A2', branch: 'Cơ sở 1 (Quận 1)', type: 'Lớp học 6-8 buổi/tuần', teacher: 'Trần Văn Hùng', students: 29 },
                    { name: 'Lớp 10A3', branch: 'Cơ sở 2 (Quận 3)', type: 'Lớp học 11 buổi/tuần', teacher: 'Lê Thu Hà', students: 31 },
                    { name: 'Lớp 10A4', branch: 'Cơ sở 2 (Quận 3)', type: 'Lớp học 5 buổi/tuần', teacher: 'Phạm Quang Dũng', students: 30 },
                    { name: 'Lớp 10A5', branch: 'Cơ sở 3 (Quận 7)', type: 'Lớp học 11 buổi/tuần', teacher: 'Hoàng Thị Bích', students: 28 },
                    { name: 'Lớp 10A6', branch: 'Cơ sở 3 (Quận 7)', type: 'Lớp học 6-8 buổi/tuần', teacher: 'Đặng Văn Nam', students: 30 },
                  ]
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  {/* Vertical line connecting children */}
                  {expandedGrades[item.grade] && (
                    <div className="absolute left-7 top-14 bottom-10 w-px bg-slate-300 z-0"></div>
                  )}
                  
                  <div 
                    onClick={() => toggleGrade(item.grade)}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group bg-white relative z-10"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-blue-600 shadow-sm">
                        <Folder className="w-6 h-6" strokeWidth={2.5} />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-[#1e3a8a]">{item.grade}</span>
                        <span className="text-sm text-slate-400 italic">(Nhấn để xem chi tiết)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-sm font-semibold">
                        {item.classes} lớp
                      </span>
                      {expandedGrades[item.grade] ? (
                        <ChevronDown className="w-5 h-5 text-slate-800 font-bold" strokeWidth={3} />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {expandedGrades[item.grade] && (
                    <div className="mt-3 space-y-3 pl-14 relative z-10">
                      {item.classList.map((cls, idx) => (
                        <div key={idx} className="relative">
                          {/* Horizontal connector line */}
                          <div className="absolute -left-7 top-1/2 w-7 h-px bg-slate-300"></div>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer group">
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <span className="text-lg font-bold text-[#0f172a]">{cls.name}</span>
                                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#b45309] bg-[#fef3c7] border border-[#fde68a] px-2.5 py-1 rounded-full">
                                  <Building2 className="w-3.5 h-3.5" />
                                  {cls.branch}
                                </span>
                                <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                                  {cls.type}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                                <User className="w-4 h-4 text-slate-400" />
                                <span>GVCN: <span className="text-slate-800">{cls.teacher}</span></span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-6 mt-4 sm:mt-0">
                              <div className="text-right">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">sĩ số</p>
                                <div className="flex items-center gap-2">
                                  <span className="text-xl font-bold text-slate-800">{cls.students}</span>
                                  <Users className="w-5 h-5 text-slate-700" />
                                </div>
                              </div>
                              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-white group-hover:border-blue-300 group-hover:bg-blue-50 transition-colors">
                                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <History className="w-6 h-6 text-slate-700" />
                <h2 className="text-xl font-bold text-slate-800">Lịch sử xếp lớp</h2>
              </div>
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto bg-slate-50/50">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200"></div>
                
                <div className="space-y-6">
                  {/* Item 1 */}
                  <div className="relative pl-12">
                    <div className="absolute left-[11px] top-5 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white"></div>
                    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <User className="w-5 h-5 text-slate-500" />
                        </div>
                        <div>
                          <div className="text-base text-slate-800 mb-1">
                            <span className="font-bold">Nguyen Van A</span> <span className="text-slate-500">(HS1001)</span>
                          </div>
                          <div className="text-slate-600">
                            Từ lớp <span className="font-bold text-slate-800">10A1</span> chuyển sang lớp <span className="font-bold text-blue-600">10A2</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="relative pl-12">
                    <div className="absolute left-[11px] top-5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-slate-500">14/05/2024 14:30</span>
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                          HỌC SINH CHUYỂN TRƯỜNG ĐẾN
                        </span>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <User className="w-5 h-5 text-slate-500" />
                        </div>
                        <div>
                          <div className="text-base text-slate-800 mb-1">
                            <span className="font-bold">Trần Thị B</span> <span className="text-slate-500">(HS1002)</span>
                          </div>
                          <div className="text-slate-600">
                            Được thêm vào lớp <span className="font-bold text-emerald-600">10A3</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="relative pl-12">
                    <div className="absolute left-[11px] top-5 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white"></div>
                    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-slate-500">12/05/2024 10:00</span>
                        <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                          CHUYỂN LỚP
                        </span>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                          <User className="w-5 h-5 text-slate-500" />
                        </div>
                        <div>
                          <div className="text-base text-slate-800 mb-1">
                            <span className="font-bold">Lê Hoàng C</span> <span className="text-slate-500">(HS1003)</span>
                          </div>
                          <div className="text-slate-600">
                            Từ lớp <span className="font-bold text-slate-800">11B1</span> chuyển sang lớp <span className="font-bold text-blue-600">11B2</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [schoolCode, setSchoolCode] = useState('');
  const [activeSchool, setActiveSchool] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (schoolCode.trim()) {
      setActiveSchool(schoolCode.trim());
    }
  };

  if (activeSchool) {
    return <DetailDashboard code={activeSchool} onBack={() => setActiveSchool(null)} />;
  }

  return <OverviewDashboard schoolCode={schoolCode} setSchoolCode={setSchoolCode} onSearch={handleSearch} />;
}

