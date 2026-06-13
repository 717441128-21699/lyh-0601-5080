export interface MembershipLevel {
  level: string;
  name: string;
  requiredSessions: number;
  icon: string;
  benefits: string[];
  color: string;
}

export const membershipLevels: MembershipLevel[] = [
  {
    level: 'bronze',
    name: '青铜学员',
    requiredSessions: 0,
    icon: '🥉',
    benefits: ['基础练习篇目', 'AI语音分析', '每周1次提醒'],
    color: '#CD7F32',
  },
  {
    level: 'silver',
    name: '白银学员',
    requiredSessions: 5,
    icon: '🥈',
    benefits: ['全部练习篇目', 'AI深度分析报告', '每日练习提醒', '标准老师预约'],
    color: '#C0C0C0',
  },
  {
    level: 'gold',
    name: '黄金学员',
    requiredSessions: 15,
    icon: '🥇',
    benefits: ['全部练习篇目含独家素材', 'AI深度分析+对比回放', '优先预约资深老师', '免费精选素材包', '专属学习计划'],
    color: '#FFD700',
  },
  {
    level: 'diamond',
    name: '钻石学员',
    requiredSessions: 30,
    icon: '💎',
    benefits: ['全部功能无限制', '优先预约所有老师', '免费素材库全权限', '一对一学习顾问', '季度配音作品展', '行业资源对接'],
    color: '#B9F2FF',
  },
];
