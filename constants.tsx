
import React from 'react';
import { LayoutDashboard, Building2, ListTodo, Settings, Phone, Mail, MapPin, User, ArrowRight } from 'lucide-react';

export const INDUSTRIES = [
  '資訊科技',
  '金融保險',
  '製造業',
  '零售電商',
  '醫療健康',
  '廣告行銷',
  '餐飲服務',
  '房地產',
  '其他'
];

export const STATUS_COLORS = {
  '名單': 'bg-gray-100 text-gray-700',
  '已聯繫': 'bg-blue-100 text-blue-700',
  '洽談中': 'bg-yellow-100 text-yellow-700',
  '已簽約': 'bg-green-100 text-green-700',
  '暫緩': 'bg-red-100 text-red-700',
};

export const NAVIGATION = [
  { name: '總覽儀表板', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
  { name: '公司清單', icon: <Building2 size={20} />, id: 'companies' },
];
