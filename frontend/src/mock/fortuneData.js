/**
 * 运势数据模拟
 * 提供星座运势的模拟数据，用于前端开发和测试
 */

// 今日运势模拟数据
export const todayFortunes = [
  {
    id: 1,
    constellationId: 1,
    constellationName: '白羊座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '活力满满，挑战自我',
    overview: '今天是白羊充满活力的一天，适合挑战新事物。工作上可能会遇到一些小阻力，但凭借你的勇气和决心都能顺利解决。感情方面，单身的白羊可能会遇到心仪的对象，已有伴侣的白羊则需要多花时间陪伴对方。',
    detailed: {
      love: { score: 4, description: '感情运势不错，单身者有机会遇到心动对象，已有伴侣的人可以安排一次浪漫约会。' },
      career: { score: 4, description: '工作上充满动力，适合主动承担新任务，展示自己的能力。' },
      wealth: { score: 3, description: '财运一般，适合稳健投资，避免冲动消费。' },
      health: { score: 5, description: '身体状况良好，精力充沛，适合进行户外运动。' },
      overall: { score: 4.5, description: '整体运势优秀，是展现自我的好时机。' }
    },
    luckyNumber: '7',
    luckyColor: '红色',
    advice: '保持积极心态，勇于尝试新事物，今天你的创造力会得到充分发挥。',
    views: 1234
  },
  {
    id: 2,
    constellationId: 2,
    constellationName: '金牛座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '务实稳重，收获满满',
    overview: '今天金牛的运势稳定上升，工作上能够踏实完成各项任务，得到领导的认可。财运方面表现不错，可能会有意外之财。感情上，金牛座的人需要多表达自己的感受，避免过于内敛。',
    detailed: {
      love: { score: 3, description: '感情需要主动经营，多与伴侣沟通，表达自己的真实想法。' },
      career: { score: 5, description: '工作运势极佳，能够顺利完成重要任务，得到同事和领导的赞赏。' },
      wealth: { score: 4, description: '财运良好，适合理财规划，可能会有意外收入。' },
      health: { score: 3, description: '注意饮食规律，避免过度劳累，保持良好的作息时间。' },
      overall: { score: 4, description: '整体运势平稳向好，适合稳步发展。' }
    },
    luckyNumber: '5',
    luckyColor: '绿色',
    advice: '保持耐心，踏实做事，今天的付出会有回报。',
    views: 1056
  },
  {
    id: 3,
    constellationId: 3,
    constellationName: '双子座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '思维活跃，沟通顺畅',
    overview: '今天双子座的思维特别活跃，适合进行创意工作和社交活动。在沟通方面表现出色，能够清晰表达自己的想法。但需要注意的是，不要过于浮躁，保持专注才能取得更好的成果。',
    detailed: {
      love: { score: 4, description: '感情运势不错，善于表达自己的感受，能够增进与伴侣的感情。' },
      career: { score: 3, description: '工作上思维敏捷，但容易分心，需要提高专注力。' },
      wealth: { score: 3, description: '财运一般，收支平衡，避免冲动消费。' },
      health: { score: 4, description: '身体状况良好，精神饱满，适合进行轻松的户外活动。' },
      overall: { score: 3.5, description: '整体运势中等偏上，思维和沟通能力突出。' }
    },
    luckyNumber: '3',
    luckyColor: '蓝色',
    advice: '利用你的沟通优势，今天是建立人脉的好时机。',
    views: 987
  },
  {
    id: 4,
    constellationId: 4,
    constellationName: '巨蟹座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '家庭和谐，情绪稳定',
    overview: '今天巨蟹座的情绪比较稳定，家庭氛围和谐。工作上能够认真负责地完成任务，但可能会有些保守，缺乏创新。感情方面，巨蟹需要给对方一些私人空间，避免过度依赖。',
    detailed: {
      love: { score: 4, description: '感情稳定，家庭生活温馨，但需要注意保持适当的个人空间。' },
      career: { score: 3, description: '工作认真负责，但缺乏创新精神，需要尝试新方法。' },
      wealth: { score: 4, description: '财运不错，适合稳健投资，长期规划。' },
      health: { score: 3, description: '注意情绪管理，保持良好心态，避免压力过大。' },
      overall: { score: 3.5, description: '整体运势平稳，家庭和感情方面表现突出。' }
    },
    luckyNumber: '2',
    luckyColor: '银色',
    advice: '多关注家人的需求，今天是增进家庭感情的好时机。',
    views: 1123
  },
  {
    id: 5,
    constellationId: 5,
    constellationName: '狮子座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '自信满满，领导魅力',
    overview: '今天狮子座的自信心爆棚，领导能力得到充分展现。在团队中能够发挥核心作用，得到大家的认可。但需要注意不要过于自我中心，学会倾听他人的意见。感情方面，单身的狮子魅力四射，有伴侣的狮子则需要多关心对方的感受。',
    detailed: {
      love: { score: 5, description: '魅力十足，单身者桃花旺盛，已有伴侣的人需要注意平衡事业与感情。' },
      career: { score: 4, description: '领导能力强，在团队中能够发挥核心作用，得到认可。' },
      wealth: { score: 3, description: '财运一般，适合理性消费，避免铺张浪费。' },
      health: { score: 4, description: '身体状况良好，但需要注意休息，避免过度劳累。' },
      overall: { score: 4.5, description: '整体运势优秀，个人魅力得到充分展现。' }
    },
    luckyNumber: '8',
    luckyColor: '金色',
    advice: '发挥你的领导才能，但也要学会倾听他人的建议。',
    views: 1567
  },
  {
    id: 6,
    constellationId: 6,
    constellationName: '处女座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '精益求精，注重细节',
    overview: '今天处女座的人特别注重细节，工作上精益求精。能够发现并解决一些潜在问题，得到同事的认可。但需要注意不要过于追求完美，适当放松自己。感情方面，处女需要学会表达自己的感受，不要过于含蓄。',
    detailed: {
      love: { score: 3, description: '感情需要主动表达，不要过于含蓄，学会浪漫。' },
      career: { score: 5, description: '工作细致认真，能够发现并解决问题，表现出色。' },
      wealth: { score: 4, description: '财运良好，善于理财，收支平衡。' },
      health: { score: 3, description: '注意劳逸结合，避免过度疲劳，保持良好的作息。' },
      overall: { score: 4, description: '整体运势良好，工作表现突出。' }
    },
    luckyNumber: '6',
    luckyColor: '灰色',
    advice: '保持严谨的工作态度，但也要学会放松，享受生活。',
    views: 876
  },
  {
    id: 7,
    constellationId: 7,
    constellationName: '天秤座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '和谐平衡，社交活跃',
    overview: '今天天秤座的人际关系运势很好，适合参加社交活动，拓展人脉。在决策方面可能会有些犹豫，需要更果断一些。感情方面，天秤魅力四射，能够吸引异性的注意。',
    detailed: {
      love: { score: 4, description: '魅力四射，社交场合表现出色，容易吸引异性注意。' },
      career: { score: 3, description: '工作运势一般，决策时容易犹豫不决，需要更果断。' },
      wealth: { score: 3, description: '财运一般，避免冲动消费，理性理财。' },
      health: { score: 4, description: '身体状况良好，心情愉快，适合进行社交活动。' },
      overall: { score: 3.5, description: '整体运势中等偏上，社交和人际关系表现突出。' }
    },
    luckyNumber: '9',
    luckyColor: '粉色',
    advice: '发挥你的社交优势，今天是拓展人脉的好时机。',
    views: 1023
  },
  {
    id: 8,
    constellationId: 8,
    constellationName: '天蝎座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '洞察力强，神秘魅力',
    overview: '今天天蝎座的洞察力特别强，能够看清事物的本质。在工作上能够深入分析问题，找到解决办法。感情方面，天蝎的神秘感会吸引异性，但需要注意不要过于封闭自己。',
    detailed: {
      love: { score: 4, description: '神秘感强，容易吸引异性，但需要学会敞开心扉。' },
      career: { score: 4, description: '洞察力强，能够深入分析问题，找到有效解决方案。' },
      wealth: { score: 5, description: '财运极佳，可能会有意外之财，适合投资。' },
      health: { score: 3, description: '注意情绪管理，避免过度紧张，保持良好心态。' },
      overall: { score: 4, description: '整体运势良好，洞察力和财运表现突出。' }
    },
    luckyNumber: '1',
    luckyColor: '紫色',
    advice: '利用你的洞察力，今天在投资和决策方面会有不错的表现。',
    views: 1345
  },
  {
    id: 9,
    constellationId: 9,
    constellationName: '射手座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '自由奔放，充满活力',
    overview: '今天射手座的人充满活力，喜欢尝试新鲜事物。在工作上可能会有些浮躁，需要提高专注力。感情方面，射手的乐观开朗很吸引人，但需要注意不要给人花心的印象。',
    detailed: {
      love: { score: 3, description: '魅力不错，但需要专一，避免给人花心的印象。' },
      career: { score: 3, description: '工作有活力，但容易分心，需要提高专注力。' },
      wealth: { score: 3, description: '财运一般，避免冲动消费，理性理财。' },
      health: { score: 5, description: '身体状况极佳，精力充沛，适合户外运动。' },
      overall: { score: 3.5, description: '整体运势中等偏上，活力和健康状况良好。' }
    },
    luckyNumber: '4',
    luckyColor: '橙色',
    advice: '保持你的热情和活力，但也要学会专注，才能取得更好的成果。',
    views: 978
  },
  {
    id: 10,
    constellationId: 10,
    constellationName: '摩羯座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '踏实肯干，目标明确',
    overview: '今天摩羯座的人目标明确，工作上踏实肯干。能够制定详细的计划并付诸实践，取得不错的成果。感情方面，摩羯可能会有些木讷，需要多表达自己的感受。',
    detailed: {
      love: { score: 2, description: '感情运势一般，需要学会表达自己的感受，增加浪漫元素。' },
      career: { score: 5, description: '工作运势极佳，目标明确，执行力强，成果显著。' },
      wealth: { score: 4, description: '财运良好，适合长期投资和理财规划。' },
      health: { score: 3, description: '注意休息，避免过度劳累，保持良好的作息。' },
      overall: { score: 3.5, description: '整体运势中等偏上，工作表现突出。' }
    },
    luckyNumber: '0',
    luckyColor: '咖啡色',
    advice: '坚持你的目标和计划，今天的努力会为未来奠定坚实的基础。',
    views: 1123
  },
  {
    id: 11,
    constellationId: 11,
    constellationName: '水瓶座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '创新思维，独立自主',
    overview: '今天水瓶座的人思维活跃，充满创新想法。在工作上能够提出独特的见解，得到同事的认可。但需要注意不要过于特立独行，学会团队合作。感情方面，水瓶需要给对方一些个人空间，保持适度的独立。',
    detailed: {
      love: { score: 4, description: '感情需要保持适当的距离，给彼此一些个人空间。' },
      career: { score: 4, description: '创新能力强，能够提出独特见解，得到认可。' },
      wealth: { score: 3, description: '财运一般，避免冲动投资，理性理财。' },
      health: { score: 4, description: '身体状况良好，精神饱满，适合进行创造性活动。' },
      overall: { score: 3.5, description: '整体运势中等偏上，创新思维突出。' }
    },
    luckyNumber: '2',
    luckyColor: '青色',
    advice: '发挥你的创新能力，但也要学会团队合作，才能取得更好的成果。',
    views: 890
  },
  {
    id: 12,
    constellationId: 12,
    constellationName: '双鱼座',
    date: new Date().toISOString().split('T')[0],
    type: 'daily',
    title: '情感丰富，直觉敏锐',
    overview: '今天双鱼座的人情感丰富，直觉敏锐。在艺术和创意方面表现出色，但在做决策时可能会过于感性。感情方面，双鱼的温柔体贴很吸引人，但需要注意不要过于依赖对方。',
    detailed: {
      love: { score: 5, description: '感情运势极佳，温柔体贴，容易吸引异性，感情甜蜜。' },
      career: { score: 3, description: '创意能力强，但在决策时可能过于感性，需要理性思考。' },
      wealth: { score: 2, description: '财运较差，避免冲动消费，注意理财。' },
      health: { score: 3, description: '注意情绪管理，保持良好心态，避免过度敏感。' },
      overall: { score: 3.5, description: '整体运势中等偏上，感情和创意方面表现突出。' }
    },
    luckyNumber: '3',
    luckyColor: '海蓝色',
    advice: '发挥你的创造力和直觉，但在做重要决策时要保持理性。',
    views: 1234
  }
];

// 按总体运势评分排序
todayFortunes.sort((a, b) => b.detailed.overall.score - a.detailed.overall.score);

// 为每个运势添加排名
todayFortunes.forEach((fortune, index) => {
  fortune.rank = index + 1;
});

// 每周运势模拟数据
export const weeklyFortunes = todayFortunes.map(fortune => ({
  ...fortune,
  id: fortune.id + 100,
  type: 'weekly',
  date: `${new Date().getFullYear()}-W${Math.ceil(new Date().getDate() / 7)}`,
  title: `${fortune.constellationName}本周运势：稳健发展`,
  overview: `本周${fortune.constellationName}的整体运势平稳上升。工作上能够稳步推进各项任务，取得不错的成果。感情方面，单身者有机会遇到心仪的对象，已有伴侣的人则需要多花时间陪伴对方。财运方面表现一般，适合稳健投资。健康状况良好，但需要注意休息，避免过度劳累。`,
  detailed: {
    love: { score: Math.min(5, fortune.detailed.love.score + 0.5), description: '本周感情运势良好，单身者有机会遇到心动对象，已有伴侣的人可以安排一次浪漫约会。' },
    career: { score: Math.min(5, fortune.detailed.career.score + 0.5), description: '工作上稳步推进，能够顺利完成各项任务，得到领导的认可。' },
    wealth: { score: fortune.detailed.wealth.score, description: '财运一般，适合稳健投资，避免冲动消费。' },
    health: { score: fortune.detailed.health.score, description: '健康状况良好，但需要注意休息，避免过度劳累。' },
    overall: { score: Math.min(5, fortune.detailed.overall.score + 0.5), description: '整体运势平稳上升，适合稳步发展。' }
  },
  views: Math.floor(fortune.views * 0.8)
}));

// 每月运势模拟数据
export const monthlyFortunes = todayFortunes.map(fortune => ({
  ...fortune,
  id: fortune.id + 200,
  type: 'monthly',
  date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`,
  title: `${fortune.constellationName}本月运势：机遇与挑战并存`,
  overview: `本月${fortune.constellationName}将面临一些机遇和挑战。工作上会有新的任务和责任，这是展示自己能力的好机会。感情方面，单身者桃花运势不错，有机会遇到理想的对象；已有伴侣的人则需要注意沟通和理解。财运方面波动较大，需要谨慎理财。健康状况总体良好，但要注意饮食和作息。`,
  detailed: {
    love: { score: Math.min(5, Math.max(1, fortune.detailed.love.score + (Math.random() - 0.5))), description: '本月感情运势有波动，单身者需要主动出击，已有伴侣的人需要加强沟通。' },
    career: { score: Math.min(5, Math.max(1, fortune.detailed.career.score + (Math.random() - 0.5))), description: '工作上有挑战也有机遇，需要把握机会，展示自己的能力。' },
    wealth: { score: Math.min(5, Math.max(1, fortune.detailed.wealth.score + (Math.random() - 0.5))), description: '财运波动较大，需要谨慎理财，避免冒险投资。' },
    health: { score: Math.min(5, Math.max(1, fortune.detailed.health.score + (Math.random() - 0.5))), description: '健康状况总体良好，但需要注意饮食和作息规律。' },
    overall: { score: Math.min(5, Math.max(1, fortune.detailed.overall.score + (Math.random() - 0.5))), description: '整体运势中等，机遇与挑战并存。' }
  },
  views: Math.floor(fortune.views * 0.6)
}));

// 获取指定星座的运势
export const getConstellationFortune = (constellationId, type = 'daily') => {
  switch (type) {
    case 'daily':
      return todayFortunes.find(f => f.constellationId === constellationId);
    case 'weekly':
      return weeklyFortunes.find(f => f.constellationId === constellationId);
    case 'monthly':
      return monthlyFortunes.find(f => f.constellationId === constellationId);
    default:
      return null;
  }
};

// 获取所有运势数据
export const getAllFortunes = (type = 'daily') => {
  switch (type) {
    case 'daily':
      return [...todayFortunes];
    case 'weekly':
      return [...weeklyFortunes];
    case 'monthly':
      return [...monthlyFortunes];
    default:
      return [];
  }
};

// 获取运势排行
export const getFortuneRanking = (type = 'daily', limit = 12) => {
  let fortunes;
  switch (type) {
    case 'daily':
      fortunes = [...todayFortunes];
      break;
    case 'weekly':
      fortunes = [...weeklyFortunes];
      break;
    case 'monthly':
      fortunes = [...monthlyFortunes];
      break;
    default:
      return [];
  }
  
  // 按总体评分排序
  return fortunes
    .sort((a, b) => b.detailed.overall.score - a.detailed.overall.score)
    .slice(0, limit)
    .map((fortune, index) => ({ ...fortune, rank: index + 1 }));
};

// 批量获取多个星座的运势
export const getBatchFortunes = (constellationIds, type = 'daily') => {
  const fortunes = getAllFortunes(type);
  return fortunes.filter(f => constellationIds.includes(f.constellationId));
};