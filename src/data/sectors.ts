export interface WheelSector {
  id: number
  persona: string
  emoji: string
  quote: string
  color: string
  textColor: string
}

export const SECTORS: WheelSector[] = [
  {
    id: 1,
    persona: '摸鱼锦鲤',
    emoji: '🐟',
    quote: '今天也是带薪冥想的一天呢~',
    color: '#FF6B9D',
    textColor: '#fff',
  },
  {
    id: 2,
    persona: '躺平哲学家',
    emoji: '🛋️',
    quote: '努力不一定成功，但不努力一定很舒服。',
    color: '#00D4AA',
    textColor: '#fff',
  },
  {
    id: 3,
    persona: '熬夜冠军',
    emoji: '🦉',
    quote: '凌晨三点的月亮，是我专属的聚光灯。',
    color: '#FFD93D',
    textColor: '#1a1a2e',
  },
  {
    id: 4,
    persona: '社恐天花板',
    emoji: '🙈',
    quote: '电梯遇同事，我选择走楼梯。',
    color: '#9B59B6',
    textColor: '#fff',
  },
  {
    id: 5,
    persona: '咖啡续命者',
    emoji: '☕',
    quote: '我的血管里流的不是血，是美式。',
    color: '#E67E22',
    textColor: '#fff',
  },
  {
    id: 6,
    persona: 'DDL 战士',
    emoji: '⚔️',
    quote: '截止日期前一晚，我就是神。',
    color: '#E74C3C',
    textColor: '#fff',
  },
  {
    id: 7,
    persona: '奶茶鉴赏家',
    emoji: '🧋',
    quote: '三分糖去冰，这是对生活的基本尊重。',
    color: '#3498DB',
    textColor: '#fff',
  },
  {
    id: 8,
    persona: '互联网梗王',
    emoji: '🎭',
    quote: '梗在嘴边，天下我有。',
    color: '#1ABC9C',
    textColor: '#fff',
  },
]

export const SECTOR_COUNT = SECTORS.length
export const SECTOR_ANGLE = 360 / SECTOR_COUNT
