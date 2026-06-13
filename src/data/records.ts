export interface PracticeRecord {
  id: string;
  studentId: string;
  pieceId: string;
  pieceTitle: string;
  pieceType: string;
  pronunciationScore: number;
  intonationScore: number;
  emotionScore: number;
  overallScore: number;
  suggestions: string[];
  date: string;
}

export const practiceRecords: PracticeRecord[] = [
  {
    id: 'r1',
    studentId: 's1',
    pieceId: 'p1',
    pieceTitle: '故乡的秋',
    pieceType: '有声书',
    pronunciationScore: 82,
    intonationScore: 78,
    emotionScore: 85,
    overallScore: 81.7,
    suggestions: ['注意第三声的饱满度', '段落间的停顿可以再自然一些', '情感表达很好，继续保持'],
    date: '2026-06-12',
  },
  {
    id: 'r2',
    studentId: 's1',
    pieceId: 'p3',
    pieceTitle: '品牌之声',
    pieceType: '广告',
    pronunciationScore: 88,
    intonationScore: 85,
    emotionScore: 80,
    overallScore: 84.3,
    suggestions: ['气息控制有明显进步', '尾音可以再收得更干净', '尝试加入更多自信感'],
    date: '2026-06-11',
  },
  {
    id: 'r3',
    studentId: 's1',
    pieceId: 'p4',
    pieceTitle: '深海奥秘',
    pieceType: '纪录片',
    pronunciationScore: 75,
    intonationScore: 72,
    emotionScore: 78,
    overallScore: 75.0,
    suggestions: ['叙述节奏偏快，建议放慢', '画面感的表达需要更多层次', '尝试用声音营造氛围感'],
    date: '2026-06-10',
  },
  {
    id: 'r4',
    studentId: 's1',
    pieceId: 'p6',
    pieceTitle: '春日物语',
    pieceType: '广播剧',
    pronunciationScore: 79,
    intonationScore: 76,
    emotionScore: 82,
    overallScore: 79.0,
    suggestions: ['情感细腻度有提升', '对话部分需要更明显的角色区分', '注意语调的起伏变化'],
    date: '2026-06-09',
  },
  {
    id: 'r5',
    studentId: 's1',
    pieceId: 'p2',
    pieceTitle: '星际探险记',
    pieceType: '动画',
    pronunciationScore: 70,
    intonationScore: 68,
    emotionScore: 74,
    overallScore: 70.7,
    suggestions: ['紧张感的表达需要更强烈', '角色切换时音色变化不够明显', '注意节奏的紧迫感'],
    date: '2026-06-08',
  },
  {
    id: 'r6',
    studentId: 's1',
    pieceId: 'p1',
    pieceTitle: '故乡的秋',
    pieceType: '有声书',
    pronunciationScore: 77,
    intonationScore: 74,
    emotionScore: 79,
    overallScore: 76.7,
    suggestions: ['发音清晰度有进步', '尝试更多情感投入', '注意句末的处理'],
    date: '2026-06-07',
  },
  {
    id: 'r7',
    studentId: 's1',
    pieceId: 'p3',
    pieceTitle: '品牌之声',
    pieceType: '广告',
    pronunciationScore: 80,
    intonationScore: 78,
    emotionScore: 72,
    overallScore: 76.7,
    suggestions: ['气息需要更稳定', '声线保持一致', '多练习腹式呼吸'],
    date: '2026-06-06',
  },
  {
    id: 'r8',
    studentId: 's1',
    pieceId: 'p4',
    pieceTitle: '深海奥秘',
    pieceType: '纪录片',
    pronunciationScore: 72,
    intonationScore: 70,
    emotionScore: 75,
    overallScore: 72.3,
    suggestions: ['纪录片叙述需要更多沉稳感', '注意科学术语的准确发音', '控制语速匀称'],
    date: '2026-06-05',
  },
];
