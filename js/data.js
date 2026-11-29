/**
 * 初始示例数据。首次打开页面时写入 localStorage，之后以本地存储为准。
 * 字段：id, type(寻物/招领), name, category, location, time, desc, contact, status, mine
 */
const SEED_RECORDS = [
  {
    id: 1, type: '招领', name: '黑色校园卡（学生卡）', category: '校园卡',
    location: '第三教学楼 2 楼走廊', time: '11-28 15:20',
    desc: '捡到一张校园卡，姓名部分被遮挡，失主可凭卡内信息联系认领。',
    contact: '微信：lost_card_01', status: '待认领', mine: false
  },
  {
    id: 2, type: '寻物', name: '一串钥匙（宿舍 + 自行车两把）', category: '钥匙',
    location: '食堂三楼', time: '11-28 12:10',
    desc: '吃完饭遗落，挂有小熊钥匙扣，宿舍区附近也找过。',
    contact: '138****2201', status: '寻回中', mine: false
  },
  {
    id: 3, type: '招领', name: '浅蓝色保温杯', category: '水杯',
    location: '图书馆 4 楼自习区', time: '11-27 19:40',
    desc: '杯身贴有贴纸，捡到后已放在值班室。',
    contact: '微信：cup_find_88', status: '待认领', mine: false
  },
  {
    id: 4, type: '寻物', name: '透明雨伞一把', category: '雨伞',
    location: '宿舍区 B 栋楼下', time: '11-27 18:05',
    desc: '下雨时落在单元门口，伞骨折叠处有磨损。',
    contact: '139****3310', status: '寻回中', mine: false
  },
  {
    id: 5, type: '招领', name: '白色蓝牙耳机（单只左耳）', category: '耳机',
    location: '运动场看台', time: '11-26 17:30',
    desc: '运动时捡到，仅左耳，充电仓未找到。',
    contact: '微信：ear_find_2', status: '待认领', mine: false
  },
  {
    id: 6, type: '寻物', name: '《数据结构》教材一本', category: '书籍',
    location: '二教 105 教室', time: '11-26 10:00',
    desc: '封面有姓名缩写 H.Y.，夹有课堂笔记。',
    contact: '微信：book_lost_9', status: '寻回中', mine: true
  },
  {
    id: 7, type: '招领', name: '黑色充电宝（20000mAh）', category: '其他',
    location: '食堂一楼', time: '11-25 13:45',
    desc: '捡到后放在服务台，型号见机身贴纸。',
    contact: '137****5567', status: '已认领', mine: false
  },
  {
    id: 8, type: '寻物', name: '灰色针织围巾一条', category: '其他',
    location: '图书馆 1 楼大厅', time: '11-25 20:15',
    desc: '针织围巾，一端有毛球。',
    contact: '微信：scarf_lost_3', status: '已归还', mine: false
  },
  {
    id: 9, type: '招领', name: '带蓝色挂绳的校园卡', category: '校园卡',
    location: '宿舍区 C 栋门卫室', time: '11-24 16:30',
    desc: '卡面贴有动漫贴纸。',
    contact: '微信：card_find_5', status: '已认领', mine: false
  }
];
