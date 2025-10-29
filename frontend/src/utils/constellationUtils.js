/**
 * 根据星座元素获取对应的颜色
 * @param {string} element - 星座元素 (fire/earth/air/water)
 * @returns {string} 对应的颜色代码
 */
export const getElementColor = (element) => {
  const colorMap = {
    fire: '#F44336',      // 红色 - 火象星座
    earth: '#8BC34A',    // 绿色 - 土象星座
    air: '#2196F3',      // 蓝色 - 风象星座
    water: '#9C27B0'     // 紫色 - 水象星座
  };
  
  return colorMap[element] || '#757575'; // 默认灰色
};

/**
 * 根据星座模式获取对应的描述
 * @param {string} modality - 星座模式 (cardinal/fixed/mutable)
 * @returns {string} 中文描述
 */
export const getModalityDescription = (modality) => {
  const descriptionMap = {
    cardinal: '开创型',
    fixed: '固定型',
    mutable: '变动型'
  };
  
  return descriptionMap[modality] || '未知';
};

/**
 * 根据星座元素获取对应的描述
 * @param {string} element - 星座元素 (fire/earth/air/water)
 * @returns {string} 中文描述
 */
export const getElementDescription = (element) => {
  const descriptionMap = {
    fire: '火象星座',
    earth: '土象星座',
    air: '风象星座',
    water: '水象星座'
  };
  
  return descriptionMap[element] || '未知';
};

/**
 * 根据出生日期计算对应的星座
 * @param {number} month - 月份 (1-12)
 * @param {number} day - 日期 (1-31)
 * @returns {object} 星座信息
 */
export const getConstellationByDate = (month, day) => {
  const constellations = [
    { name: '摩羯座', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, element: 'earth', modality: 'cardinal' },
    { name: '水瓶座', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, element: 'air', modality: 'fixed' },
    { name: '双鱼座', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, element: 'water', modality: 'mutable' },
    { name: '白羊座', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, element: 'fire', modality: 'cardinal' },
    { name: '金牛座', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, element: 'earth', modality: 'fixed' },
    { name: '双子座', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, element: 'air', modality: 'mutable' },
    { name: '巨蟹座', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, element: 'water', modality: 'cardinal' },
    { name: '狮子座', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, element: 'fire', modality: 'fixed' },
    { name: '处女座', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, element: 'earth', modality: 'mutable' },
    { name: '天秤座', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, element: 'air', modality: 'cardinal' },
    { name: '天蝎座', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, element: 'water', modality: 'fixed' },
    { name: '射手座', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, element: 'fire', modality: 'mutable' }
  ];
  
  // 处理摩羯座的跨年份情况
  if (month === 12 && day >= 22 || month === 1 && day <= 19) {
    return constellations.find(c => c.name === '摩羯座');
  }
  
  // 查找对应星座
  return constellations.find(astro => {
    // 处理同一年份的情况
    if (astro.startMonth === astro.endMonth) {
      return month === astro.startMonth && day >= astro.startDay && day <= astro.endDay;
    }
    
    // 处理不同月份的情况
    return (
      (month === astro.startMonth && day >= astro.startDay) ||
      (month === astro.endMonth && day <= astro.endDay)
    );
  });
};

/**
 * 获取星座的日期范围文本
 * @param {string} name - 星座名称
 * @returns {string} 日期范围文本
 */
export const getConstellationDateRange = (name) => {
  const dateRangeMap = {
    '白羊座': '3月21日 - 4月19日',
    '金牛座': '4月20日 - 5月20日',
    '双子座': '5月21日 - 6月20日',
    '巨蟹座': '6月21日 - 7月22日',
    '狮子座': '7月23日 - 8月22日',
    '处女座': '8月23日 - 9月22日',
    '天秤座': '9月23日 - 10月22日',
    '天蝎座': '10月23日 - 11月21日',
    '射手座': '11月22日 - 12月21日',
    '摩羯座': '12月22日 - 1月19日',
    '水瓶座': '1月20日 - 2月18日',
    '双鱼座': '2月19日 - 3月20日'
  };
  
  return dateRangeMap[name] || '';
};

/**
 * 获取星座的守护星文本
 * @param {string} name - 星座名称
 * @returns {string} 守护星文本
 */
export const getConstellationRulingPlanet = (name) => {
  const rulingPlanetMap = {
    '白羊座': '火星',
    '金牛座': '金星',
    '双子座': '水星',
    '巨蟹座': '月亮',
    '狮子座': '太阳',
    '处女座': '水星',
    '天秤座': '金星',
    '天蝎座': '冥王星/火星',
    '射手座': '木星',
    '摩羯座': '土星',
    '水瓶座': '天王星/土星',
    '双鱼座': '海王星/木星'
  };
  
  return rulingPlanetMap[name] || '';
};

/**
 * 获取星座符号
 * @param {string} name - 星座名称
 * @returns {string} 星座符号
 */
export const getConstellationSymbol = (name) => {
  const symbolMap = {
    '白羊座': '♈',
    '金牛座': '♉',
    '双子座': '♊',
    '巨蟹座': '♋',
    '狮子座': '♌',
    '处女座': '♍',
    '天秤座': '♎',
    '天蝎座': '♏',
    '射手座': '♐',
    '摩羯座': '♑',
    '水瓶座': '♒',
    '双鱼座': '♓'
  };
  
  return symbolMap[name] || '';
};

/**
 * 获取今日运势评分对应的表情
 * @param {number} score - 评分 (1-5)
 * @returns {string} 表情符号
 */
export const getScoreEmoji = (score) => {
  const emojiMap = {
    1: '😢',
    2: '😔',
    3: '😐',
    4: '😊',
    5: '😄'
  };
  
  return emojiMap[score] || '😐';
};

/**
 * 格式化日期显示
 * @param {Date|string} date - 日期对象或日期字符串
 * @returns {string} 格式化后的日期字符串
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * 格式化周显示
 * @param {string} weekStr - 周字符串 (YYYY-WW 格式)
 * @returns {string} 格式化后的周显示
 */
export const formatWeek = (weekStr) => {
  if (!weekStr || !weekStr.includes('-W')) {
    return weekStr;
  }
  
  const [year, week] = weekStr.split('-W');
  return `${year}年 第${week}周`;
};

/**
 * 格式化月显示
 * @param {string} monthStr - 月字符串 (YYYY-MM 格式)
 * @returns {string} 格式化后的月显示
 */
export const formatMonth = (monthStr) => {
  if (!monthStr || !monthStr.includes('-')) {
    return monthStr;
  }
  
  const [year, month] = monthStr.split('-');
  return `${year}年${month}月`;
};