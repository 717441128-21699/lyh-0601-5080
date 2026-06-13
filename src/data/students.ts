export interface Student {
  id: string;
  name: string;
  avatar: string;
  voiceTypes: string[];
  level: string;
  preferences: string[];
  membershipLevel: string;
  totalSessions: number;
  reminderEnabled: boolean;
  reminderTime: string;
}

export const currentStudent: Student = {
  id: 's1',
  name: '林晓声',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20woman%20with%20short%20hair%2C%20warm%20smile%2C%20professional%20headshot%2C%20soft%20lighting&image_size=square',
  voiceTypes: ['女中音', '温柔音'],
  level: '中级',
  preferences: ['有声书', '动画', '纪录片'],
  membershipLevel: 'silver',
  totalSessions: 8,
  reminderEnabled: true,
  reminderTime: '09:00',
};

export const voiceTypeOptions = [
  '男低音', '男中音', '男高音',
  '女低音', '女中音', '女高音',
  '中性音', '温柔音', '磁性音', '清亮音',
];

export const levelOptions = ['入门', '初级', '中级', '高级', '专业'];

export const preferenceOptions = ['有声书', '广告', '动画', '纪录片', '游戏', '影视', '广播剧'];
