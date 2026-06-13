export interface PracticePiece {
  id: string;
  title: string;
  type: string;
  difficulty: string;
  duration: number;
  content: string;
  tags: string[];
}

export const practicePieces: PracticePiece[] = [
  {
    id: 'p1',
    title: '故乡的秋',
    type: '有声书',
    difficulty: '中级',
    duration: 180,
    content: '秋天来了，故乡的田野变成了一片金色的海洋。稻穗低垂着头，像是在向大地感恩。远处的山峦披上了五彩的衣裳，红的似火，黄的如金，绿的像玉。村口的老槐树下，几位老人正悠闲地聊着天，讲述着那些年的故事...',
    tags: ['情感表达', '节奏控制'],
  },
  {
    id: 'p2',
    title: '星际探险记',
    type: '动画',
    difficulty: '高级',
    duration: 240,
    content: '指挥官，前方探测到未知信号源！雷达显示有异常波动，建议立刻调整航线！舰桥上的红灯疯狂闪烁，警报声响彻整个太空站。我深吸一口气，按下了通讯按钮：全体注意，进入一级战斗准备！',
    tags: ['角色扮演', '紧张感'],
  },
  {
    id: 'p3',
    title: '品牌之声',
    type: '广告',
    difficulty: '初级',
    duration: 30,
    content: '品质生活，从心开始。每一刻，都值得被温柔以待。全新系列，为您而生。',
    tags: ['气息控制', '声线稳定'],
  },
  {
    id: 'p4',
    title: '深海奥秘',
    type: '纪录片',
    difficulty: '中级',
    duration: 300,
    content: '在人类很少涉足的深海之下，隐藏着一个令人叹为观止的世界。这里的生物以超乎想象的方式生存着，它们发出的微弱光芒，是这片永恒黑暗中唯一的希望之光...',
    tags: ['叙述节奏', '画面感'],
  },
  {
    id: 'p5',
    title: '剑与魔法',
    type: '游戏',
    difficulty: '高级',
    duration: 200,
    content: '勇士，你已经走到了命运的十字路口。北方是冰封的龙巢，南方是燃烧的魔王城。你的剑上还残留着上一场战斗的痕迹，而你的心中，那团永不熄灭的火焰正在等待下一次燃烧！',
    tags: ['力量感', '角色切换'],
  },
  {
    id: 'p6',
    title: '春日物语',
    type: '广播剧',
    difficulty: '中级',
    duration: 260,
    content: '春天的风轻轻拂过樱花树，花瓣如雪片般飘落。她站在桥头，望着远方模糊的身影，轻声呢喃：你说过会回来的，可是这个春天，花又开了，你却不在。一滴泪落在桥栏上，融进了暮色...',
    tags: ['情感细腻', '语调变化'],
  },
];

export function getRecommendedPieces(voiceTypes: string[], level: string, preferences: string[]): PracticePiece[] {
  let filtered = [...practicePieces];
  if (preferences.length > 0) {
    const prefMatched = filtered.filter(p => preferences.includes(p.type));
    if (prefMatched.length > 0) filtered = prefMatched;
  }
  const levelOrder = ['入门', '初级', '中级', '高级', '专业'];
  const levelIdx = levelOrder.indexOf(level);
  const nearbyLevels = levelOrder.slice(Math.max(0, levelIdx - 1), levelIdx + 2);
  const levelMatched = filtered.filter(p => nearbyLevels.includes(p.difficulty));
  if (levelMatched.length > 0) filtered = levelMatched;
  return filtered.slice(0, 4);
}
