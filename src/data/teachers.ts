export interface Teacher {
  id: string;
  name: string;
  avatar: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  pricePerSession: number;
  bio: string;
  yearsExp: number;
}

export const teachers: Teacher[] = [
  {
    id: 't1',
    name: '赵声远',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20middle-aged%20Chinese%20man%20with%20glasses%2C%20professional%20look%2C%20warm%20expression%2C%20studio%20lighting&image_size=square',
    specialties: ['有声书', '纪录片'],
    rating: 4.9,
    reviewCount: 326,
    pricePerSession: 198,
    bio: '资深配音导演，20年行业经验，曾指导多部获奖有声书作品',
    yearsExp: 20,
  },
  {
    id: 't2',
    name: '陈雅音',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20woman%20with%20long%20hair%2C%20elegant%20style%2C%20professional%20headshot%2C%20soft%20lighting&image_size=square',
    specialties: ['动画', '游戏'],
    rating: 4.8,
    reviewCount: 218,
    pricePerSession: 168,
    bio: '动画配音专家，参与过多部热门动画和游戏配音工作',
    yearsExp: 12,
  },
  {
    id: 't3',
    name: '王铭声',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20man%20with%20stylish%20hair%2C%20creative%20look%2C%20professional%20photo%2C%20dramatic%20lighting&image_size=square',
    specialties: ['广告', '影视'],
    rating: 4.7,
    reviewCount: 156,
    pricePerSession: 148,
    bio: '广告配音金牌讲师，擅长商业配音技巧和声音品牌塑造',
    yearsExp: 8,
  },
  {
    id: 't4',
    name: '李婉清',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20Chinese%20woman%20with%20bob%20haircut%2C%20friendly%20smile%2C%20professional%20headshot%2C%20bright%20lighting&image_size=square',
    specialties: ['广播剧', '有声书'],
    rating: 4.9,
    reviewCount: 289,
    pricePerSession: 188,
    bio: '广播剧配音指导，多部热播广播剧声音导演',
    yearsExp: 15,
  },
];
