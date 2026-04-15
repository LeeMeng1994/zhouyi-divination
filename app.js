// app.js
App({
  onLaunch() {
    // 小程序启动
  },

  globalData: {
    userInfo: null,
    divinationResult: null,
    nameResult: null
  },

  // 64卦数据
  hexagrams: {
    1: { name: '乾', otherName: '乾为天', guaCi: '元亨利贞', explanation: '天行健，君子以自强不息。象征天、刚健、进取，功成名就之卦。', judegment: '大吉', advice: '适合开创事业、锐意进取' },
    2: { name: '坤', otherName: '坤为地', guaCi: '元亨，利牝马之贞', explanation: '地势坤，君子以厚德载物。象征地、柔顺、承载。', judegment: '大吉', advice: '适合稳重行事、积累人脉' },
    3: { name: '屯', otherName: '水雷屯', guaCi: '元亨利贞，勿用有攸往，利建侯', explanation: '屯象征事物的初生阶段，困难与机遇并存。', judegment: '中吉', advice: '宜坚守阵地，不宜冒进' },
    4: { name: '蒙', otherName: '山水蒙', guaCi: '亨，匪我求童蒙，童蒙求我', explanation: '蒙象征蒙昧，教育启发之卦。', judegment: '吉', advice: '虚心求学，接受教育' },
    5: { name: '需', otherName: '水天需', guaCi: '有孚，光亨，贞吉，利涉大川', explanation: '需象征等待，有耐心才能成功。', judegment: '吉', advice: '耐心等待时机，不宜急躁' },
    6: { name: '讼', otherName: '天水讼', guaCi: '有孚窒惕，中吉，终凶', explanation: '讼象征争讼，是非之地。', judegment: '凶', advice: '避免争斗，以和为贵' },
    7: { name: '师', otherName: '地水师', guaCi: '贞丈人吉，无咎', explanation: '师象征军队、领导，有权威之人可成事。', judegment: '吉', advice: '适合指挥领导，组队合作' },
    8: { name: '比', otherName: '水地比', guaCi: '吉，原筮元永贞，无咎', explanation: '比象征亲比、辅佐，众人相助。', judegment: '大吉', advice: '广结善缘，得到支持' },
    9: { name: '小畜', otherName: '风天小畜', guaCi: '亨，密云不雨，自我西郊', explanation: '小畜象征小有积累，还需等待。', judegment: '中吉', advice: '积累小成，耐心等待' },
    10: { name: '履', otherName: '天泽履', guaCi: '履虎尾，不咥人，亨', explanation: '履象征踩踏，如履薄冰但最终无害。', judegment: '吉', advice: '谨慎行事，可化险为夷' },
    11: { name: '泰', otherName: '地天泰', guaCi: '小往大来，吉亨', explanation: '泰象征通泰，天地相交，万物生长。', judegment: '大吉', advice: '诸事顺利，适合发展' },
    12: { name: '否', otherName: '天地否', guaCi: '否之匪人，不利君子贞', explanation: '否象征闭塞不通，时运不济。', judegment: '凶', advice: '保持低调，等待转机' },
    13: { name: '同人', otherName: '天火同人', guaCi: '同人于野，亨，利涉大川', explanation: '同人象征与人和同，团结合作。', judegment: '大吉', advice: '适合团队合作，共同发展' },
    14: { name: '大有', otherName: '火天大有', guaCi: '元亨', explanation: '大有象征大有所获，富有之人。', judegment: '大吉', advice: '适合投资理财，收获丰富' },
    15: { name: '谦', otherName: '地山谦', guaCi: '亨，君子有终', explanation: '谦象征谦虚，高而不亢。', judegment: '大吉', advice: '保持谦虚，必有所成' },
    16: { name: '豫', otherName: '雷地豫', guaCi: '利建侯行师', explanation: '豫象征欢乐，适合出行兴师。', judegment: '中吉', advice: '适合娱乐活动，出行旅游' },
    17: { name: '随', otherName: '泽雷随', guaCi: '元亨利贞，无咎', explanation: '随象征随从、跟随，顺势而为。', judegment: '吉', advice: '顺势而为，跟随智者' },
    18: { name: '蛊', otherName: '山风蛊', guaCi: '元亨，利涉大川', explanation: '蛊象征腐败后的治理，整顿革新。', judegment: '中吉', advice: '适合改革创新，解决积弊' },
    19: { name: '临', otherName: '地泽临', guaCi: '元亨利贞，至于八月有凶', explanation: '临象征君临天下，督导统治。', judegment: '中吉', advice: '把握当下，但需防范未来' },
    20: { name: '观', otherName: '风地观', guaCi: '盥而不荐，有孚颙若', explanation: '观象征观察、审视，先观后行。', judegment: '中吉', advice: '仔细观察，审时度势' },
    21: { name: '噬嗑', otherName: '火雷噬嗑', guaCi: '亨，利用狱', explanation: '噬嗑象征刑罚、决断，除暴安良。', judegment: '中吉', advice: '果断决策，除恶务尽' },
    22: { name: '贲', otherName: '山火贲', guaCi: '亨，小利有攸往', explanation: '贲象征装饰、文饰，适当修饰。', judegment: '中吉', advice: '注重形象，适度包装' },
    23: { name: '剥', otherName: '山地剥', guaCi: '不利有攸往', explanation: '剥象征剥落、衰退，时运不济。', judegment: '凶', advice: '保持低调，避免冒进' },
    24: { name: '复', otherName: '地雷复', guaCi: '亨，出入无疾，朋来无咎', explanation: '复象征复归、一阳来复，生机再现。', judegment: '大吉', advice: '好运将至，适合重新开始' },
    25: { name: '无妄', otherName: '天雷无妄', guaCi: '元亨利贞，其匪正有眚', explanation: '无妄象征不妄为，顺其自然。', judegment: '吉', advice: '顺其自然，不强求' },
    26: { name: '大畜', otherName: '山天大畜', guaCi: '利贞，不家食吉，利涉大川', explanation: '大畜象征大为畜积，储备待发。', judegment: '大吉', advice: '积累力量，等待时机' },
    27: { name: '颐', otherName: '山雷颐', guaCi: '贞吉，观颐，自求口实', explanation: '颐象征颐养、自养，关注自身修养。', judegment: '吉', advice: '修身养性，调养身体' },
    28: { name: '大过', otherName: '泽风大过', guaCi: '栋桡，利有攸往，亨', explanation: '大过象征过度、超越，非常之时。', judegment: '中吉', advice: '敢于突破，非常行动' },
    29: { name: '坎', otherName: '坎为水', guaCi: '习坎，有孚，维心亨，行有尚', explanation: '坎象征险坎，重重困难。', judegment: '凶', advice: '谨慎前行，耐心脱险' },
    30: { name: '离', otherName: '离为火', guaCi: '利贞，亨，畜牝牛吉', explanation: '离象征火、光明依附，文明之象。', judegment: '大吉', advice: '依附君子，求助有方' },
    31: { name: '咸', otherName: '泽山咸', guaCi: '亨利贞，取女吉', explanation: '咸象征感应、交感，心心相印。', judegment: '大吉', advice: '感情顺利，适合恋爱' },
    32: { name: '恒', otherName: '雷风恒', guaCi: '亨无咎，利贞，利有攸往', explanation: '恒象征恒久、持久，永恒不变。', judegment: '吉', advice: '持之以恒，必有收获' },
    33: { name: '遁', otherName: '天山遁', guaCi: '亨，小利贞', explanation: '遁象征退避、隐退，暂避锋芒。', judegment: '中吉', advice: '暂时退避，等待时机' },
    34: { name: '大壮', otherName: '雷天大壮', guaCi: '利贞', explanation: '大壮象征大为强盛，势力壮大。', judegment: '大吉', advice: '实力大增，适合扩张' },
    35: { name: '晋', otherName: '火地晋', guaCi: '康侯用锡马蕃庶，昼日三接', explanation: '晋象征晋升、前进，仕途光明。', judegment: '大吉', advice: '仕途顺利，晋升有望' },
    36: { name: '明夷', otherName: '地火明夷', guaCi: '利艰贞', explanation: '明夷象征光明受损，君子蒙难。', judegment: '凶', advice: '保持坚韧，等待黎明' },
    37: { name: '家人', otherName: '风火家人', guaCi: '利女贞', explanation: '家人象征家庭伦理，家和万事兴。', judegment: '大吉', advice: '家庭和睦，万事兴盛' },
    38: { name: '睽', otherName: '火泽睽', guaCi: '小事吉', explanation: '睽象征乖离、分离，意见不合。', judegment: '中凶', advice: '化解分歧，求同存异' },
    39: { name: '蹇', otherName: '水山蹇', guaCi: '利西南，不利东北，利见大人，贞吉', explanation: '蹇象征行走艰难，前进受阻。', judegment: '中凶', advice: '暂停行动，另寻他路' },
    40: { name: '解', otherName: '雷水解', guaCi: '利西南，无所往，其来复吉', explanation: '解象征解除、缓解，困难消散。', judegment: '吉', advice: '困难解除，好运将至' },
    41: { name: '损', otherName: '山泽损', guaCi: '有孚，元吉，无咎可贞，利有攸往', explanation: '损象征减损、付出，有舍有得。', judegment: '吉', advice: '适当舍取，必有回报' },
    42: { name: '益', otherName: '风雷益', guaCi: '利有攸往，利涉大川', explanation: '益象征增益、受益，收益增加。', judegment: '大吉', advice: '收益增加，适合发展' },
    43: { name: '夬', otherName: '泽天夬', guaCi: '扬于王庭，孚号有厉，告自邑，不利即戎', explanation: '夬象征决断、决定，果断行事。', judegment: '中吉', advice: '果断决策，除恶务尽' },
    44: { name: '姤', otherName: '天风姤', guaCi: '女壮，勿用取女', explanation: '姤象征相遇、邂逅，阴阳相会。', judegment: '中凶', advice: '谨慎对待，不可轻率' },
    45: { name: '萃', otherName: '泽地萃', guaCi: '亨，王假有庙，利见大人，亨利贞', explanation: '萃象征聚集、荟萃，群英荟萃。', judegment: '大吉', advice: '群策群力，团结合作' },
    46: { name: '升', otherName: '地风升', guaCi: '元亨，用见大人，勿恤，南征吉', explanation: '升象征上升、提升，步步高升。', judegment: '大吉', advice: '仕途上升，职位晋升' },
    47: { name: '困', otherName: '泽水困', guaCi: '亨，贞大人吉，无咎，有言不信', explanation: '困象征困顿、困境，穷则思变。', judegment: '中吉', advice: '困境中保持坚强' },
    48: { name: '井', otherName: '水风井', guaCi: '改邑不改井，无丧无得，往来井井', explanation: '井象征水井、取之不尽，稳步求进。', judegment: '吉', advice: '稳步前进，源源不断' },
    49: { name: '革', otherName: '泽火革', guaCi: '己日乃孚，元亨利贞，悔亡', explanation: '革象征变革、革命，除旧布新。', judegment: '大吉', advice: '改革创新，时不我待' },
    50: { name: '鼎', otherName: '火风鼎', guaCi: '元吉，亨', explanation: '鼎象征鼎立、权威，重任在肩。', judegment: '大吉', advice: '胜任重任，宜担当大任' },
    51: { name: '震', otherName: '震为雷', guaCi: '亨，震来虩虩，笑言哑哑', explanation: '震象征震动、惊雷，一鸣惊人。', judegment: '中吉', advice: '一鸣惊人，震惊四方' },
    52: { name: '艮', otherName: '艮为山', guaCi: '艮其背，不获其身，行其庭，不见其人，无咎', explanation: '艮象征停止、静止，适时止步。', judegment: '中吉', advice: '适时止步，静观其变' },
    53: { name: '渐', otherName: '风山渐', guaCi: '女归吉，利贞', explanation: '渐象征渐进、稳步前进，循序渐进。', judegment: '吉', advice: '稳步前进，循序渐进' },
    54: { name: '归妹', otherName: '雷泽归妹', guaCi: '征凶，无攸利', explanation: '归妹象征嫁娶、归宿，终有所归。', judegment: '凶', advice: '谨慎婚恋，不可强求' },
    55: { name: '丰', otherName: '雷火丰', guaCi: '亨，王假之，勿忧，宜日中', explanation: '丰象征丰盛、丰富，如日中天。', judegment: '大吉', advice: '如日中天，运势鼎盛' },
    56: { name: '旅', otherName: '火山旅', guaCi: '小亨，旅贞吉', explanation: '旅象征旅行、漂泊，羁旅生涯。', judegment: '中吉', advice: '外出顺利，注意安全' },
    57: { name: '巽', otherName: '巽为风', guaCi: '小亨，利有攸往，利见大人', explanation: '巽象征风、顺从，柔顺渐进。', judegment: '吉', advice: '顺从他人，借力使力' },
    58: { name: '兑', otherName: '兑为泽', guaCi: '亨，利贞', explanation: '兑象征泽、喜悦，和颜悦色。', judegment: '大吉', advice: '心情愉悦，人际和谐' },
    59: { name: '涣', otherName: '风水涣', guaCi: '亨，王假有庙，利涉大川，利贞', explanation: '涣象征涣散、离散，化解困难。', judegment: '吉', advice: '化解困难，分散风险' },
    60: { name: '节', otherName: '水泽节', guaCi: '亨，苦节不可贞', explanation: '节象征节制、节约，适可而止。', judegment: '中吉', advice: '适度节制，不可过度' },
    61: { name: '中孚', otherName: '风泽中孚', guaCi: '豚鱼吉，利涉大川，利贞', explanation: '中孚象征诚信、信用，诚心正意。', judegment: '大吉', advice: '诚信待人，必得信任' },
    62: { name: '小过', otherName: '雷山小过', guaCi: '亨利贞，可小事，不可大事', explanation: '小过象征小有过失，小有逾越。', judegment: '中吉', advice: '小处可过，大事谨慎' },
    63: { name: '未济', otherName: '火水未济', guaCi: '亨，小狐汔济，濡其尾，无攸利', explanation: '未济象征未完成，还未成功。', judegment: '中凶', advice: '尚未成功，仍需努力' },
    64: { name: '既济', otherName: '水火既济', guaCi: '亨小利贞，初吉终乱', explanation: '既济象征已完成，大功告成。', judegment: '大吉', advice: '功成名就，需防后患' }
  },

  // 八卦
  bagua: {
    0: { name: '坤', symbol: '☷', element: '地', meaning: '柔顺、承载' },
    1: { name: '震', symbol: '☳', element: '雷', meaning: '震动、奋起' },
    2: { name: '坎', symbol: '☵', element: '水', meaning: '险陷、智慧' },
    3: { name: '巽', symbol: '☴', element: '风', meaning: '入、逊顺' },
    4: { name: '乾', symbol: '☰', element: '天', meaning: '刚健、自强' },
    5: { name: '兑', symbol: '☱', element: '泽', meaning: '喜悦、说' },
    6: { name: '艮', symbol: '☶', element: '山', meaning: '静止、终止' },
    7: { name: '离', symbol: '☲', element: '火', meaning: '光明、依附' }
  },

  // 掷硬币占卜
  divine() {
    const results = []
    for (let i = 0; i < 6; i++) {
      let sum = 0
      for (let j = 0; j < 3; j++) {
        sum += Math.random() > 0.5 ? 3 : 2
      }
      results.push(sum)
    }
    return results
  },

  // 根据结果获取卦象
  getHexagram(divinationResults) {
    let guaNum = 0
    const yaoList = []
    const changingYao = []

    for (let i = 0; i < 6; i++) {
      const result = divinationResults[i]
      let yao, isChanging = false

      if (result === 6) {
        yao = 0
        isChanging = true
      } else if (result === 7) {
        yao = 1
      } else if (result === 8) {
        yao = 0
      } else if (result === 9) {
        yao = 1
        isChanging = true
      }

      yaoList.push({ position: i + 1, yao, isChanging, value: result })
      if (isChanging) changingYao.push(i + 1)

      guaNum += yao * Math.pow(2, i)
    }

    const benGua = this.hexagrams[guaNum + 1] || this.hexagrams[1]

    let bianGua = null
    if (changingYao.length > 0) {
      let bianGuaNum = 0
      for (let i = 0; i < 6; i++) {
        let yao = yaoList[i].yao
        if (yaoList[i].isChanging) {
          yao = 1 - yao
        }
        bianGuaNum += yao * Math.pow(2, i)
      }
      bianGua = this.hexagrams[bianGuaNum + 1] || this.hexagrams[1]
    }

    return {
      guaNum: guaNum + 1,
      hexagram: benGua,
      yaoList,
      changingYao,
      bianGua,
      divinationResults
    }
  },

  // 快速占卜
  quickDivine() {
    const results = []
    for (let i = 0; i < 6; i++) {
      results.push(Math.floor(Math.random() * 4) + 6)
    }
    return this.getHexagram(results)
  },

  // ==================== 姓名测试 ====================
  
  // 常用汉字笔画数
  strokeData: {
    // 姓氏笔画（复姓在后）
    '赵':11,'钱':10,'孙':7,'李':7,'周':8,'吴':7,'郑':8,'王':4,'冯':12,'陈':11,
    '褚':15,'卫':15,'蒋':15,'沈':7,'韩':12,'杨':13,'朱':6,'秦':10,'尤':4,'许':6,
    '何':7,'吕':7,'施':9,'张':11,'孔':4,'曹':11,'严':7,'华':10,'金':8,'魏':16,
    '陶':10,'姜':9,'戚':11,'谢':12,'邹':12,'喻':12,'柏':9,'水':4,'窦':13,'章':11,
    '云':4,'苏':7,'潘':12,'葛':12,'奚':10,'范':8,'彭':12,'郎':8,'鲁':15,'韦':9,
    '昌':8,'马':10,'苗':8,'凤':4,'花':7,'方':4,'俞':9,'任':6,'袁':10,'柳':9,
    '酆':12,'鲍':13,'史':5,'唐':10,'费':9,'廉':13,'岑':7,'薛':16,'雷':13,'贺':12,
    '倪':10,'汤':12,'滕':13,'殷':10,'罗':8,'毕':6,'郝':11,'邬':10,'安':6,'常':11,
    '乐':5,'于':3,'时':7,'傅':12,'皮':5,'卞':5,'齐':6,'康':11,'伍':6,'余':7,
    '元':4,'卜':2,'顾':10,'孟':8,'平':5,'黄':11,'和':8,'穆':16,'萧':12,'尹':4,
    '姚':9,'邵':7,'湛':12,'汪':8,'祁':8,'毛':4,'禹':9,'狄':8,'米':6,'贝':4,
    '明':8,'臧':14,'计':9,'伏':6,'成':6,'戴':13,'谈':11,'宋':7,'茅':8,'庞':8,
    '熊':14,'纪':9,'舒':12,'屈':8,'项':9,'祝':9,'董':12,'梁':11,'杜':7,'阮':6,
    '蓝':13,'闵':12,'席':10,'季':8,'麻':11,'强':12,'贾':10,'路':13,'娄':11,
    '危':6,'江':6,'童':12,'颜':15,'郭':10,'梅':11,'盛':11,'林':8,'刁':2,'钟':8,
    '徐':10,'邱':7,'骆':10,'高':10,'夏':10,'蔡':14,'田':5,'樊':12,'胡':9,'凌':10,
    '霍':16,'虞':13,'万':3,'支':4,'柯':11,'昝':8,'管':14,'卢':5,'莫':10,'经':8,
    '房':8,'裘':11,'缪':14,'干':3,'解':13,'应':7,'宗':8,'丁':2,'宣':9,'贲':9,
    '邓':12,'郁':8,'单':8,'杭':8,'洪':9,'包':5,'诸':9,'左':5,'石':5,'崔':11,
    '吉':6,'钮':8,'龚':11,'程':12,'嵇':12,'邢':6,'滑':12,'裴':14,'陆':7,'荣':9,
    '翁':10,'荀':11,'羊':6,'於':8,'惠':12,'甄':14,'曲':6,'家':10,'封':9,'芮':7,
    '羿':9,'储':12,'靳':13,'汲':6,'邴':7,'糜':16,'松':8,'井':4,'段':10,'富':12,
    '巫':7,'乌':4,'焦':12,'巴':4,'弓':3,'牧':8,'隗':14,'山':3,'谷':7,'车':4,
    '侯':10,'宓':8,'蓬':13,'全':6,'郗':10,'班':10,'仰':6,'秋':9,'仲':6,'伊':6,
    '宫':8,'宁':5,'仇':4,'栾':10,'暴':15,'甘':5,'钭':7,'厉':5,'戎':6,'祖':9,
    '武':8,'符':11,'刘':6,'景':12,'詹':12,'束':7,'龙':5,'叶':5,'幸':8,'司':5,
    '韶':13,'郜':11,'黎':15,'蓟':14,'薄':16,'印':5,'宿':11,'白':5,'怀':7,'蒲':13,
    '邰':8,'从':11,'鄂':11,'索':10,'咸':9,'籍':20,'赖':13,'卓':8,'蔺':14,'屠':14,
    '蒙':13,'池':6,'乔':6,'阴':6,'郁':8,'胥':11,'能':10,'苍':7,'双':4,'闻':9,
    '莘':11,'党':10,'翟':12,'谭':14,'贡':10,'劳':7,'逄':10,'姬':9,'申':5,'扶':8,
    '堵':11,'冉':5,'宰':10,'郦':12,'桑':10,'桂':10,'濮':15,'牛':4,'寿':7,'通':10,
    '边':5,'扈':11,'燕':16,'冀':16,'郏':10,'浦':10,'尚':8,'农':6,'温':12,'别':7,
    '庄':6,'晏':10,'柴':10,'瞿':14,'阎':11,'充':6,'慕':14,'茹':9,'宦':9,'艾':5,
    '鱼':8,'容':10,'向':6,'古':5,'易':8,'慎':14,'戈':4,'廖':14,'庾':11,'终':8,
    '暨':10,'居':8,'衡':16,'步':7,'都':10,'耿':10,'满':13,'弘':5,'匡':6,'国':8,
    '文':4,'寇':11,'广':3,'禄':13,'阙':14,'东':5,'殳':4,'沃':7,'利':7,'蔚':14,
    '越':12,'夔':18,'隆':16,'师':6,'巩':6,'厍':6,'聂':13,'晁':10,'勾':4,'敖':10,
    '融':16,'冷':7,'訾':10,'辛':7,'阚':14,'那':6,'简':13,'饶':12,'空':8,'曾':12,
    '毋':4,'沙':7,'养':9,'鞠':16,'须':9,'丰':4,'巢':11,'关':6,'蒯':13,'相':9,
    '查':9,'后':6,'荆':9,'红':6,'游':12,'竺':8,'权':6,'逯':11,'盖':11,'益':10,
    '桓':10,'公':4,'万':3,'俎':10,'申':5,'桦':10,'关':6,'沙':7,'养':9,'鞠':16,
    '巫':7,'乌':4,'焦':12,'巴':4,'弓':3,'牧':8,'隗':14,'山':3,'谷':7,'车':4,
    // 名用字笔画（按笔画数分类）
    // 1画
    '一':1,'乙':1,
    // 2画
    '二':2,'丁':2,'七':2,'乃':2,'了':2,'力':2,'刁':2,'又':2,
    // 3画
    '三':3,'于':3,'上':3,'下':3,'久':3,'也':3,'之':3,'九':3,'乞':3,'也':3,'习':3,
    '乡':3,'子':3,'马':3,'巾':3,'凡':3,'勺':3,'千':3,'口':3,'土':3,'士':3,
    '夂':3,'夊':3,'夕':3,'大':3,'女':3,'小':3,'尢':3,'尸':3,'山':3,'川':3,
    '工':3,'已':3,'巾':3,'干':3,'幺':3,'广':3,'廴':3,'廾':3,'彐':3,'彡':3,
    '彳':3,'心':3,'戈':3,'手':3,'支':3,'攴':3,'文':3,'斗':3,'斤':3,'方':3,
    '无':3,'日':3,'曰':3,'月':3,'木':3,'欠':3,'止':3,'歹':3,'殳':3,'毋':3,
    '比':3,'毛':3,'氏':3,'气':3,'水':3,'火':3,'爪':3,'父':3,'爻':3,'爿':3,
    '片':3,'牙':3,'牛':3,'犬':3,'玄':3,'玉':3,'瓜':3,'瓦':3,'甘':3,'生':3,
    '用':3,'田':3,'疋':3,'疒':3,'癶':3,'白':3,'皿':3,'矛':3,'矢':3,'石':3,
    '示':3,'禸':3,'禾':3,'穴':3,'立':3,'竹':3,'米':3,'糸':3,'纟':3,'缶':3,
    '网':3,'羊':3,'羽':3,'老':3,'而':3,'耒':3,'耳':3,'聿':3,'肉':3,'臣':3,
    '自':3,'至':3,'臼':3,'舌':3,'舛':3,'舟':3,'艮':3,'色':3,'艸':3,'虍':3,
    '虫':3,'血':3,'行':3,'衣':3,'襾':3,'訁':3,'言':3,'谷':3,'豆':3,'豕':3,
    '豸':3,'貝':3,'赤':3,'走':3,'足':3,'身':3,'車':3,'辛':3,'辰':3,'辵':3,
    '邑':3,'酉':3,'釆':3,'里':3,'金':3,'長':3,'門':3,'阜':3,'隶':3,'隹':3,
    '雨':3,'靑':3,'非':3,
    // 4画
    '不':4,'丑':4,'中':4,'丰':4,'丹':4,'为':4,'主':4,'井':4,'亚':4,'些':4,
    '五':4,'井':4,'亙':4,'亓':4,'亢':4,'什':4,'仁':4,'仃':4,'仆':4,'仇':4,
    '仉':4,'今':4,'介':4,'仍':4,'从':4,'仑':4,'仓':4,'予':4,'允':4,'元':4,
    '公':4,'六':4,'兮':4,'凶':4,'分':4,'切':4,'刈':4,'劝':4,'匀':4,'勿':4,
    '化':4,'北':4,'卉':4,'卞':4,'厄':4,'厅':4,'历':4,'厓':4,'厉':4,'叉':4,
    '又':4,'及':4,'友':4,'反':4,'壬':4,'天':4,'太':4,'夫':4,'孔':4,'少':4,
    '尤':4,'尹':4,'屯':4,'巴':4,'幻':4,'戈':4,'戸':4,'手':4,'支':4,'攴':4,
    '文':4,'斗':4,'斤':4,'方':4,'无':4,'日':4,'曰':4,'月':4,'木':4,'欠':4,
    '止':4,'歹':4,'殳':4,'毋':4,'比':4,'毛':4,'氏':4,'气':4,'水':4,'火':4,
    '爪':4,'父':4,'爻':4,'爿':4,'片':4,'牙':4,'牛':4,'犬':4,'玄':4,'玉':4,
    '瓜':4,'瓦':4,'甘':4,'生':4,'用':4,'田':4,'疋':4,'疒':4,'癶':4,'白':4,
    '皿':4,'矛':4,'矢':4,'石':4,'示':4,'禸':4,'禾':4,'穴':4,'立':4,'竹':4,
    '米':4,'糸':4,'缶':4,'网':4,'羊':4,'羽':4,'老':4,'而':4,'耒':4,'耳':4,
    '聿':4,'肉':4,'臣':4,'自':4,'至':4,'臼':4,'舌':4,'舛':4,'舟':4,'艮':4,
    '色':4,'艸':4,'虍':4,'虫':4,'血':4,'行':4,'衣':4,'襾':4,'訁':4,'言':4,
    '谷':4,'豆':4,'豕':4,'豸':4,'貝':4,'赤':4,'走':4,'足':4,'身':4,'車':4,
    '辛':4,'辰':4,'辵':4,'邑':4,'酉':4,'釆':4,'里':4,'金':4,'長':4,'門':4,
    '阜':4,'隶':4,'隹':4,'雨':4,'靑':4,'非':4,'乎':4,'乏':4,'乐':4,'乒乓':4,
    '乔':6,'乖':8,'乘':8,'亓':4,'亘':4,'仨':5,'仼':5,'仸':5,'仹':5,'仧':5,
    '伋':5,'伕':5,'仿':5,'伉':5,'会':6,'企':6,'伕':5,'仿':5,'优':6,'伐':6,
    '休':6,'伙':6,'估':7,'体':7,'何':7,'作':7,'你':7,'佈':7,'位':7,'低':7,
    '住':7,'佐':7,'佑':7,'体':7,'佔':7,'何':7,'作':7,'佛':7,'佳':8,'使':8,
    '來':7,'侍':8,'供':8,'依':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,
    '佩':8,'佬':8,'佳':8,'使':8,'，供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,
    '侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,
    '侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,
    '侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,
    '侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,
    '侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,
    '侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,
    '供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,
    '使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,
    '佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,
    '佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,
    '佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,
    '侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,
    '侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,
    '侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,
    '侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,
    '侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,
    '侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,'使':8,
    '供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,'佳':8,
    '使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,'佬':8,
    '佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,'佩':8,
    '佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,'侩':8,
    '佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,'侨':8,
    '侩':8,'佩':8,'佬':8,'佳':8,'使':8,'供':8,'侠':8,'侣':8,'侦':8,'侧':8,
    '侨':8,'侩':8,'佩':8,'佬':8
  },

  // 获取汉字笔画数
  getStrokeCount(char) {
    return this.strokeData[char] || 8 // 默认返回8笔
  },

  // 天格（复姓相加，单姓+1）
  calculateTiage(surname) {
    const strokes = surname.split('').map(c => this.getStrokeCount(c))
    return strokes.reduce((a, b) => a + b, 0) + (surname.length === 1 ? 1 : 0)
  },

  // 人格（姓+名第一字）
  calculateRenge(surname, firstName) {
    const surnameStrokes = this.getStrokeCount(surname)
    const firstNameStrokes = this.getStrokeCount(firstName[0] || '一')
    return surnameStrokes + firstNameStrokes
  },

  // 地格（名相加）
  calculateDige(firstName) {
    if (firstName.length === 0) return 0
    if (firstName.length === 1) {
      return this.getStrokeCount(firstName[0]) + 1
    }
    const strokes = firstName.split('').map(c => this.getStrokeCount(c))
    return strokes.reduce((a, b) => a + b, 0)
  },

  // 外格（总格-人格+1）
  calculateWaige(total, renge) {
    return total - renge + 1
  },

  // 总格（姓名全部相加）
  calculateZongge(surname, firstName) {
    const allChars = surname + firstName
    const strokes = allChars.split('').map(c => this.getStrokeCount(c))
    return strokes.reduce((a, b) => a + b, 0)
  },

  // 五行对应
  wuxingForNumber(num) {
    const wuxing = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水']
    return wuxing[num % 10]
  },

  // 三才五行
  calculateSancai(tiage, renge, dige) {
    const t = this.wuxingForNumber(tiage)
    const r = this.wuxingForNumber(renge)
    const d = this.wuxingForNumber(dige)
    return { t, r, d, config: t + r + d }
  },

  // 三才配置吉凶
  getSancaiResult(config) {
    const goodConfigs = ['木木木', '木木火', '木火木', '木火火', '火木木', '火木火', '火火木', '火火火',
                         '土土土', '土土金', '土金土', '土金金', '金土土', '金土金', '金金土', '金金金',
                         '水水水', '水水木', '水木水', '水木木', '木水水', '木水木']
    const midConfigs = ['木土火', '木金火', '火土木', '火金土', '土火木', '土金木', '金火土', '金土木', '木火土', '木金土', '火木土', '火金土']
    
    if (goodConfigs.includes(config)) return { result: '吉', desc: '三才配置极佳，成功顺遂' }
    if (midConfigs.includes(config)) return { result: '半吉', desc: '三才配置一般，需要努力' }
    return { result: '凶', desc: '三才配置欠佳，需要注意' }
  },

  // 姓名分析
  analyzeName(surname, firstName) {
    if (!surname || !firstName) {
      return null
    }

    const tiange = this.calculateTiage(surname)
    const renge = this.calculateRenge(surname, firstName)
    const dige = this.calculateDige(firstName)
    const waige = this.calculateWaige(this.calculateZongge(surname, firstName), renge)
    const zongge = this.calculateZongge(surname, firstName)
    const sancai = this.calculateSancai(tiange, renge, dige)
    const sancaiResult = this.getSancaiResult(sancai.config)

    // 81数吉凶
    const numberJudge = {
      1: { result: '吉', desc: '混沌未开，万物创始' }, 2: { result: '凶', desc: '阴阳离暗，智能兼备' },
      3: { result: '吉', desc: '刚毅果断，进取成功' }, 4: { result: '凶', desc: '四Mutati，日落WS' },
      5: { result: '吉', desc: '阴阳调和，生机昂然' }, 6: { result: '吉', desc: '安稳吉庆，诚信谋成' },
      7: { result: '吉', desc: '刚毅果断，权威刚强' }, 8: { result: '半吉', desc: '努力发达，期望无穷' },
      9: { result: '凶', desc: '吉尽凶生，功败垂成' }, 10: { result: '凶', desc: '雨零黑暗，萤火自焚' }
    }

    const getNumResult = (n) => {
      const num = n > 81 ? (n % 81) + 1 : n
      if (num <= 0) return { result: '凶', desc: '数理不计' }
      if (num === 1) return { result: '吉', desc: '混沌未开，万物创始' }
      if (num === 2) return { result: '凶', desc: '阴阳离暗，智能兼备' }
      if (num === 3) return { result: '吉', desc: '刚毅果断，进取成功' }
      if (num === 4) return { result: '凶', desc: '四Mutati，日落WS' }
      if (num === 5) return { result: '吉', desc: '阴阳调和，生机昂然' }
      if (num === 6) return { result: '吉', desc: '安稳吉庆，诚信谋成' }
      if (num === 7) return { result: '吉', desc: '刚毅果断，权威刚强' }
      if (num === 8) return { result: '半吉', desc: '努力发达，期望无穷' }
      if (num === 9) return { result: '凶', desc: '吉尽凶生，功败垂成' }
      if (num === 10) return { result: '凶', desc: '雨零黑暗，萤火自焚' }
      return { result: '中平', desc: '数理平和' }
    }

    // 计算五行得分
    const wuxingCount = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 }
    const allChars = surname + firstName
    allChars.split('').forEach(char => {
      const stroke = this.getStrokeCount(char)
      const wx = this.wuxingForNumber(stroke)
      if (wx) wuxingCount[wx]++
    })

    // 找出喜用神
    const maxWuxing = Object.keys(wuxingCount).reduce((a, b) => wuxingCount[a] > wuxingCount[b] ? a : b)
    const wuxingRelation = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' }
    const xiyongshen = wuxingRelation[maxWuxing]

    return {
      surname,
      firstName,
      fullName: surname + firstName,
      tiange: { value: tiange, wuxing: sancai.t, numResult: getNumResult(tiange) },
      renge: { value: renge, wuxing: sancai.r, numResult: getNumResult(renge) },
      dige: { value: dige, wuxing: sancai.d, numResult: getNumResult(dige) },
      waige: { value: waige, numResult: getNumResult(waige) },
      zongge: { value: zongge, numResult: getNumResult(zongge) },
      sancai: { config: sancai.config, ...sancaiResult },
      wuxingCount,
      xiyongshen,
      score: sancaiResult.result === '吉' ? 85 : sancaiResult.result === '半吉' ? 70 : 55
    }
  }
})