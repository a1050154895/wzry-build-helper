(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WZRY = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {

  var HERO_RAW = [
    '亚瑟|war|p|t,c','铠|war|p|b,d','花木兰|war|p|b,d','达摩|war|p|c,d','老夫子|war|p|c,a,k','关羽|war|p|d,c','马超|war|p|d,k','孙策|war|p|c,d','李信|war|p|b,k','曜|war|p|d,k','狂铁|war|p|h,k','芈月|war|m|h,k','曹操|war|p|h,k','宫本武藏|war|p|b,d','雅典娜|war|p|b,d','哪吒|war|p|d,c','杨戬|war|p|c,k','元歌|war|p|b,d,c','姬小满|war|p|d,c','大司命|war|p|d,b','影|war|p|b,d','司空震|war|m|a,k','吕布|war|p|r,t,k','夏洛特|war|p|k,d','暃|war|p|d,b','盘古|war|p|c,a','亚连|war|p|b,d,c',
    '韩信|ass|p|b,d','李白|ass|p|b,d','兰陵王|ass|p|u,b,d','阿轲|ass|p|u,b,d','娜可露露|ass|p|b,d','赵云|ass|p|d,k','孙悟空|ass|p|b,a','露娜|ass|m|d,k','不知火舞|ass|m|b,d','司马懿|ass|m|b,d','云中君|ass|p|d,a','镜|ass|p|b,d','澜|ass|p|d,b,k','典韦|ass|p|a,k,r','刘备|ass|p|a,k','裴擒虎|ass|x|d,a','云缨|ass|p|c,d','百里玄策|ass|p|d,b','橘右京|ass|p|b,d','阿古朵|ass|p|h,c',
    '妲己|mage|m|b,c','安琪拉|mage|m|b,c','王昭君|mage|m|c,p','小乔|mage|m|b,p','甄姬|mage|m|c,p','貂蝉|mage|m|k,h,d','上官婉儿|mage|m|b,d','诸葛亮|mage|m|b,d','干将莫邪|mage|m|p,b','嬴政|mage|m|p','武则天|mage|m|c,p','周瑜|mage|m|p,k','张良|mage|m|c,g,b','女娲|mage|m|c,p','墨子|mage|m|c,p','扁鹊|mage|m|h,k,p','高渐离|mage|m|b,k','米莱狄|mage|m|p','沈梦溪|mage|m|p,b','西施|mage|m|c','杨玉环|mage|m|h,p','嫦娥|mage|m|t,k','金蝉|mage|m|c','弈星|mage|m|c,p','海月|mage|m|b,c','姜子牙|mage|m|c,p','海诺|mage|x|k','赵怀真|mage|x|c,t','苍|mage|m|c,b',
    '后羿|adc|p|a,k','鲁班七号|adc|p|a,b','狄仁杰|adc|p|a,c','孙尚香|adc|p|b,a','马可波罗|adc|p|a,r,d','公孙离|adc|p|a,d','伽罗|adc|p|a,p','虞姬|adc|p|p','百里守约|adc|p|p,b,u','黄忠|adc|p|a,p','成吉思汗|adc|p|a','李元芳|adc|p|a,d','艾琳|adc|m|a','戈娅|adc|p|a,p','莱西奥|adc|p|a,b','卢雅娜|adc|p|a,b','敖隐|adc|p|b,a','蒙犽|adc|p|a,p','元流射手|adc|p|a','元流之子|adc|p|a,k',
    '蔡文姬|sup|m|h,s,c','瑶|sup|m|s,c','庄周|sup|m|t,c','太乙真人|sup|m|c,h','孙膑|sup|m|h,c','大乔|sup|m|c','鬼谷子|sup|m|c,u,d','明世隐|sup|m|h','鲁班大师|sup|p|c,d','桑启|sup|m|h,s,k','朵莉亚|sup|m|h,s,c','空空儿|sup|p|c,u','钟馗|sup|m|c,g','元流辅助|sup|p|t,c',
    '廉颇|tank|p|t,c','白起|tank|p|t,c,h','猪八戒|tank|p|t,h,c','项羽|tank|p|t,c','苏烈|tank|p|t,c','夏侯惇|tank|p|t,c','张飞|tank|p|t,s,c','牛魔|tank|p|t,c','东皇太一|tank|m|t,c,g','刘邦|tank|p|t,s,c','盾山|tank|p|t,c','刘禅|tank|p|t,c','程咬金|tank|p|h,t,k','蒙恬|tank|p|t'
  ];

  var HEROES = HERO_RAW.map(function (s) {
    var p = s.split('|');
    return { name: p[0], role: p[1], dmg: p[2], tags: p[3].split(',') };
  });
  var seen = {};
  HEROES = HEROES.filter(function (h) { if (seen[h.name]) return false; seen[h.name] = 1; return true; });
  var HERO_MAP = {};
  HEROES.forEach(function (h) { HERO_MAP[h.name] = h; });

  var ALIAS = {
    '鲁班':'鲁班七号','火舞':'不知火舞','娜可':'娜可露露','猴子':'孙悟空','东皇':'东皇太一',
    '马可':'马可波罗','守约':'百里守约','干将':'干将莫邪','上官':'上官婉儿','婉儿':'上官婉儿',
    '太乙':'太乙真人','小明':'明世隐','夏侯':'夏侯惇','木兰':'花木兰','香香':'孙尚香',
    '阿离':'公孙离','元芳':'李元芳','梦溪':'沈梦溪','玉环':'杨玉环','宫本':'宫本武藏',
    '昭君':'王昭君','猪':'猪八戒','八戒':'猪八戒','鱼':'庄周',
    '玄策':'百里玄策','阿古':'阿古朵','元流':'元流之子','亚莲':'亚连'
  };

  var ROLES = { war:'对抗 / 战士', ass:'打野 / 刺客', mage:'中路 / 法师', adc:'发育 / 射手', tank:'坦边 / 坦克', sup:'游走 / 辅助' };
  var ROLE_ORDER = ['war','ass','mage','adc','tank','sup'];
  var TAGCN = { c:'控制',h:'高回复',s:'护盾',d:'突进切后排',b:'爆发',t:'高坦度',a:'攻速 / 普攻依赖',r:'真实伤害',p:'远程消耗',u:'隐身潜行',k:'持续作战',g:'强压制' };

  var PEEL = ['蔡文姬','瑶','桑启','朵莉亚','孙膑','明世隐','太乙真人','大乔','庄周','刘邦','张飞','牛魔'];
  var ENGAGE = ['东皇太一','鬼谷子','牛魔','廉颇','白起','项羽','苏烈','吕布','张飞','鲁班大师','钟馗','盾山','刘禅'];
  var SPLIT = ['老夫子','关羽','马超','哪吒','刘邦','大乔','李信','韩信','芈月','程咬金'];

  var CORE = {
    war:['暗影战斧','冰痕之握','宗师之力'],
    ass:['追击刀锋','暗影战斧','宗师之力'],
    mage:['回响之杖','博学者之怒','痛苦面具'],
    adc:['影刃','无尽战刃','破晓'],
    tank:['巨人之握','红莲斗篷','极寒风暴'],
    sup:['近卫荣耀','救赎之翼']
  };
  var FALLBACK = {
    war:['破军','暴烈之甲','血魔之怒','名刀·司命'],
    ass:['破军','名刀·司命','碎星锤','无尽战刃'],
    mage:['虚无法杖','辉月','金色圣剑','贤者的庇护'],
    adc:['末世','逐日之弓','名刀·司命','泣血之刃'],
    tank:['霸者重装','不祥征兆','魔女斗篷','血魔之怒'],
    sup:['极影','不祥征兆','魔女斗篷','奔狼纹章']
  };
  var ITEM_ICON = {
    '抵抗之靴':'韧','影忍之足':'甲','冷静之靴':'冷','急速战靴':'速','秘法之靴':'法',
    '制裁之刃':'伤','梦魇之牙':'伤','魔女斗篷':'魔','永夜守护':'夜','破魔刀':'破',
    '不祥征兆':'祥','反伤刺甲':'反','极寒风暴':'寒','碎星锤':'碎','破晓':'晓',
    '虚无法杖':'虚','日暮之流':'暮','名刀·司命':'名','贤者的庇护':'复','辉月':'月',
    '纯净苍穹':'纯','血魔之怒':'血','霸者重装':'霸','不死鸟之眼':'鸟','形昭之鉴':'昭',
    '救赎之翼':'救','冰霜冲击':'霜','旭日初光':'旭','凝冰之息':'凝','暴烈之甲':'烈',
    '逐日之弓':'逐','破军':'军','泣血之刃':'泣','末世':'末','金色圣剑':'金','极影':'极',
    '奔狼纹章':'狼','暗影战斧':'斧','冰痕之握':'冰','宗师之力':'宗','追击刀锋':'刃',
    '回响之杖':'响','博学者之怒':'帽','痛苦面具':'面','影刃':'影','无尽战刃':'尽',
    '巨人之握':'握','红莲斗篷':'莲','近卫荣耀':'卫'
  };

  var MATCH_NAMES = HEROES.map(function (h) { return h.name; }).concat(Object.keys(ALIAS));
  MATCH_NAMES.sort(function (a, b) { return b.length - a.length; });

  function parseHeroes(text) {
    if (!text) return [];
    var s = String(text), found = [], i = 0;
    while (i < s.length && found.length < 5) {
      var hit = null;
      for (var k = 0; k < MATCH_NAMES.length; k++) {
        if (s.indexOf(MATCH_NAMES[k], i) === i) { hit = MATCH_NAMES[k]; break; }
      }
      if (hit) {
        var canon = ALIAS[hit] || hit;
        if (HERO_MAP[canon] && found.indexOf(canon) < 0) found.push(canon);
        i += hit.length;
      } else i++;
    }
    return found;
  }

  function features(enemies) {
    var f = { phys:0,magic:0,control:0,heal:0,dive:0,burst:0,tank:0,atkspd:0,poke:0,trueDmg:0,stealth:0 };
    enemies.forEach(function (name) {
      var h = HERO_MAP[name]; if (!h) return;
      var t = h.tags;
      if (h.dmg === 'p') f.phys++; else if (h.dmg === 'm') f.magic++; else { f.phys += 0.5; f.magic += 0.5; }
      if (t.indexOf('c') >= 0 || t.indexOf('g') >= 0) f.control++;
      if (t.indexOf('h') >= 0 || t.indexOf('s') >= 0) f.heal++;
      if (t.indexOf('d') >= 0 || t.indexOf('u') >= 0) f.dive++;
      if (t.indexOf('b') >= 0) f.burst++;
      if (t.indexOf('t') >= 0) f.tank++;
      if (t.indexOf('a') >= 0) f.atkspd++;
      if (t.indexOf('p') >= 0) f.poke++;
      if (t.indexOf('r') >= 0) f.trueDmg++;
      if (t.indexOf('u') >= 0) f.stealth++;
    });
    return f;
  }

  function allyFeatures(allies) {
    var A = { front:0,back:0,control:0,heal:0,peel:0,phys:0,magic:0,engage:0,split:0 };
    allies.forEach(function (name) {
      var h = HERO_MAP[name]; if (!h) return;
      var t = h.tags;
      if (h.role === 'tank' || t.indexOf('t') >= 0) A.front++;
      if (h.role === 'adc' || h.role === 'mage' || t.indexOf('b') >= 0) A.back++;
      if (t.indexOf('c') >= 0 || t.indexOf('g') >= 0) A.control++;
      if (t.indexOf('h') >= 0 || t.indexOf('s') >= 0) A.heal++;
      if (PEEL.indexOf(name) >= 0) A.peel++;
      if (h.dmg === 'p') A.phys++; else if (h.dmg === 'm') A.magic++; else { A.phys += 0.5; A.magic += 0.5; }
      if (ENGAGE.indexOf(name) >= 0) A.engage++;
      if (SPLIT.indexOf(name) >= 0) A.split++;
    });
    return A;
  }

  function enemyRules(f, r, hero) {
    var R = [];
    var magicSelf = hero ? (hero.dmg === 'm' || hero.dmg === 'x') : (r === 'mage' || r === 'sup' || r === 'tank');
    var physSelf = hero ? (hero.dmg === 'p' || hero.dmg === 'x') : (r === 'war' || r === 'ass' || r === 'adc');
    if (f.control >= 2) R.push({ w:96, label:'控制链密集', opt:['抵抗之靴','纯净苍穹','血魔之怒'], why:'被先手控住就交不出技能，韧性优先于面板属性' });
    if (f.heal >= 2) R.push({ w:93, label:'敌方回复体系成型', opt:magicSelf ? ['梦魇之牙','制裁之刃'] : ['制裁之刃','梦魇之牙'], why:'重伤削减约一半回血，别让对面的程咬金、蔡文姬们把血线抬回来' });
    if (f.dive >= 2 || f.burst >= 3) R.push({ w:90, label:'切后排 / 爆发威胁高', opt:{
      mage:['辉月','贤者的庇护'], adc:['名刀·司命','纯净苍穹','贤者的庇护'],
      war:['名刀·司命','贤者的庇护','血魔之怒'], ass:['名刀·司命','贤者的庇护','血魔之怒'],
      tank:['贤者的庇护','血魔之怒','冰霜冲击'], sup:['贤者的庇护','救赎之翼','旭日初光']
    }[r], why:'预购保命装，团战里多活一秒比多一件输出装值钱' });
    if (f.magic >= 2) R.push({ w:86, label:'法术伤害占比高', opt:physSelf ? ['破魔刀','魔女斗篷','永夜守护'] : ['魔女斗篷','永夜守护','不死鸟之眼'], why:'中期就要补魔抗，别等被法师一套秒了才想起来' });
    if (f.tank >= 2) R.push({ w:84, label:'前排坦度高 / 护甲成型', opt:{
      adc:['破晓','碎星锤'], war:['碎星锤','暗影战斧'], ass:['碎星锤','暗影战斧'],
      mage:['虚无法杖','日暮之流'], tank:[], sup:[]
    }[r], why:'固定穿透不够用了，补百分比穿透才打得动前排' });
    if (f.phys >= 3) R.push({ w:80, label:'物理输出点偏多', opt:['不祥征兆','反伤刺甲','影忍之足'], why:'物防收益最高，优先堆对应抗性而不是纯血量' });
    if (f.atkspd >= 2) R.push({ w:76, label:'依赖普攻 / 攻速的射手多', opt:['不祥征兆','极寒风暴'], why:'减攻速和移速的装备能直接废掉持续平A' });
    if (f.trueDmg >= 1) R.push({ w:72, label:'存在真实伤害', opt:['不祥征兆','霸者重装','血魔之怒'], why:'真伤不吃双抗，堆生命值比堆护甲魔抗有效' });
    if (f.poke >= 2) R.push({ w:68, label:'远程消耗 / poke 多', opt:['魔女斗篷','霸者重装','不死鸟之眼'], why:'护盾和脱战回复能顶住反复消耗，避免被磨到残血开不了团' });
    if (f.stealth >= 1 && r === 'sup') R.push({ w:64, label:'对面有隐身刺客', opt:['形昭之鉴','救赎之翼'], why:'反隐和群体护盾，保后排别被兰陵王白嫖' });
    return R;
  }

  function allyRules(A, E, hero, r) {
    var R = [];
    if (A.front === 0 && (r === 'war' || r === 'ass' || r === 'tank'))
      R.push({ w:80, label:'己方没有前排', opt:['不祥征兆','暴烈之甲','血魔之怒'], replace:{ war:'宗师之力', ass:'宗师之力', tank:'红莲斗篷' }[r], why:'没人扛伤，你得半肉顶上去，纯输出进场就融化' });
    if (A.back >= 3 && (r === 'war' || r === 'tank'))
      R.push({ w:76, label:'己方后排已经够多', opt:['不祥征兆','魔女斗篷','霸者重装'], replace:'宗师之力', why:'输出不缺，你该把格子让给承伤和开团' });
    if (A.peel >= 1 && (r === 'adc' || r === 'mage'))
      R.push({ w:74, label:'队里有保护型辅助', opt:['逐日之弓','博学者之怒','破军'], replace:'名刀·司命', why:'有人保你，保命装往后放，先把输出拉满' });
    if (A.control <= 1 && (r === 'war' || r === 'tank' || r === 'sup'))
      R.push({ w:70, label:'己方控制不足', opt:['冰痕之握','极寒风暴','凝冰之息'], replace:null, why:'补一件留人装，不然团战没人能留住对面' });
    if (A.phys >= 3 && r === 'mage')
      R.push({ w:68, label:'己方物理伤害扎堆', opt:['虚无法杖','日暮之流','博学者之怒'], replace:null, why:'对面必然堆护甲，你是主要法术输出，法穿要提前' });
    if (A.heal >= 2 && E.heal >= 2 && (r === 'adc' || r === 'mage'))
      R.push({ w:64, label:'队友有回复体系', opt:['不死鸟之眼','泣血之刃'], replace:null, why:'配合自家治疗，续航装收益更高' });
    if (A.engage >= 1 && (r === 'adc' || r === 'mage'))
      R.push({ w:62, label:'队里有强开团', opt:['逐日之弓','回响之杖','博学者之怒'], replace:null, why:'有人先手，你放心把输出打满' });
    if (hero && hero.tags.indexOf('h') >= 0)
      R.push({ w:60, label:hero.name + '自带回复', opt:['不死鸟之眼','霸者重装'], replace:null, why:'回复型英雄出不死鸟之眼，回血收益明显更高' });
    if (A.split >= 2 && (r === 'adc' || r === 'mage'))
      R.push({ w:56, label:'队友偏带线牵制', opt:['逐日之弓','回响之杖'], replace:null, why:'别硬抱团，出点拉扯装跟着转线' });
    return R;
  }

  function pick(opt, build) {
    if (!opt) return null;
    for (var i = 0; i < opt.length; i++) if (build.indexOf(opt[i]) < 0) return opt[i];
    return null;
  }
  function shoe(f, r) {
    if (f.control >= 2) return '抵抗之靴';
    if (f.atkspd >= 2 || f.phys >= 3) return '影忍之足';
    if (r === 'mage') return '秘法之靴';
    if (r === 'adc') return '急速战靴';
    if (r === 'sup') return '冷静之靴';
    return '抵抗之靴';
  }
  function spell(f, r) {
    if (r === 'ass') return '惩戒（打野位固定）';
    if ((f.control >= 3 || f.dive >= 2) && (r === 'adc' || r === 'mage')) return '净化 / 闪现（控制太多优先净化）';
    if (r === 'sup') return '治疗术 / 干扰';
    if (r === 'tank' || r === 'war') return '闪现 / 终结';
    return '闪现';
  }
  function tips(f, r, A) {
    var T = [];
    if (f.heal >= 2) T.push('重伤装放到第二或第三件做，不要拖到六神装才补。');
    if (f.control >= 2) T.push('团战别第一个进场，等对面交完关键控制再上。');
    if (f.dive >= 2) T.push('站位靠后、留位移技能，不要单人深清线。');
    if (f.tank >= 2) T.push('先处理前排，别把爆发技能全砸在辅助身上。');
    if (f.burst >= 3) T.push('后期留预购栏，复活甲、名刀、辉月按手速轮换。');
    if (f.trueDmg >= 1) T.push('对面有真伤时别一味堆双抗，血量装更实在。');
    if (A && A.front === 0) T.push('己方没前排，别抢着开团，等队友跟上再进场。');
    if (A && A.peel >= 1) T.push('有辅助保你，站位可以稍微靠前一点。');
    if (!T.length) T.push('双方阵容比较均衡，按常规核心装走，回城时按经济差微调。');
    T.push('出装是起点，看一眼经济面板和敌方实际出装再改最后一两件。');
    return T.slice(0, 5);
  }

  function analyze(opts) {
    opts = opts || {};
    var enemies = (opts.enemies || []).filter(function (n) { return !!HERO_MAP[n]; }).slice(0, 5);
    var mine = opts.mine || '';
    var myHero = HERO_MAP[mine] || null;
    var allies = (opts.allies || []).filter(function (n) { return !!HERO_MAP[n]; }).slice(0, 5);
    if (allies.length < 5 && myHero && allies.indexOf(mine) < 0) allies.push(mine);
    if (!enemies.length) return null;

    var r;
    if (myHero && !opts.roleLocked) r = myHero.role;
    else r = ROLE_ORDER.indexOf(opts.role) >= 0 ? opts.role : (myHero ? myHero.role : 'adc');

    var f = features(enemies), A = allyFeatures(allies);
    var ER = enemyRules(f, r, myHero), AR = allyRules(A, f, myHero, r);
    var build = [shoe(f, r)];
    CORE[r].forEach(function (n) { if (build.indexOf(n) < 0) build.push(n); });
    var reasons = {};
    build.forEach(function (n) { reasons[n] = '核心装 · 本定位的固定骨架'; });
    reasons[build[0]] = '鞋类 · 按敌方控制与伤害类型定';

    var applied = [], spare = [];
    for (var i = 0; i < ER.length; i++) {
      var n = pick(ER[i].opt, build);
      if (!n || build.length >= 6) { spare.push(ER[i]); continue; }
      build.push(n); reasons[n] = ER[i].label; applied.push(ER[i]);
    }
    var fb = FALLBACK[r], j = 0;
    while (build.length < 6 && j < fb.length) {
      if (build.indexOf(fb[j]) < 0) { build.push(fb[j]); reasons[fb[j]] = '补位装 · 填充第六格'; }
      j++;
    }

    var allyApplied = [], allySpare = [], allyCount = 0;
    for (var k = 0; k < AR.length; k++) {
      var rule = AR[k];
      if (allyCount >= 2) { allySpare.push(rule); continue; }
      var target = rule.replace;
      if (target && build.indexOf(target) >= 0) {
        var idx = build.indexOf(target);
        var rest = build.filter(function (_, q) { return q !== idx; });
        var pickN = pick(rule.opt, rest);
        if (pickN) {
          build[idx] = pickN; reasons[pickN] = rule.label;
          allyApplied.push(rule); allyCount++; continue;
        }
      }
      if (build.length < 6) {
        var add = pick(rule.opt, build);
        if (add) { build.push(add); reasons[add] = rule.label; allyApplied.push(rule); allyCount++; continue; }
      }
      allySpare.push(rule);
    }

    var threats = enemies.map(function (name) {
      return { name:name, tags:HERO_MAP[name].tags.map(function (t) { return TAGCN[t] || t; }) };
    });
    var sp = spell(f, r);
    var myLabel = mine ? '我玩' + mine + '（' + ROLES[r] + '）' : ROLES[r];

    var buildText = '【克制出装 · ' + myLabel + '】\n我方：' + allies.join('、') +
      '\n对面：' + enemies.join('、') + '\n出装：' + build.join(' → ') + '\n召唤师技能：' + sp;
    var shortText = '克制出装｜' + (mine ? '我玩' + mine : ROLES[r].split(' / ')[1]) + ' vs ' + enemies.join('、') +
      '\n' + build.join(' → ') +
      '\n重点：' + (applied.length ? applied.map(function (x) { return x.label; }).slice(0, 2).join('、') : '按核心装正常打') +
      (allyApplied.length ? ' ｜ 配合队友：' + allyApplied[0].label : '') + ' ｜ 技能：' + sp.split('（')[0];

    return {
      enemies:enemies, allies:allies, mine:mine, myHero:myHero, role:r,
      features:f, allyFeatures:A, build:build, reasons:reasons,
      applied:applied, spare:spare, allyApplied:allyApplied, allySpare:allySpare,
      threats:threats, spell:sp, tips:tips(f, r, A),
      buildText:buildText, shortText:shortText
    };
  }


  // ══════════════════════════════════════════════════════════════
  //  反制：根据敌方已出装备算应对
  // ══════════════════════════════════════════════════════════════
  var ITEM_DATA = (function () {
    if (typeof WZRY_ITEMS !== 'undefined' && WZRY_ITEMS) return WZRY_ITEMS.RAW;
    try { if (typeof require === 'function') return require('./items.js').RAW; } catch (e) {}
    return [];
  })();
  var ITEM_MAP = {};
  ITEM_DATA.forEach(function (x) { ITEM_MAP[x.name] = x; });

  var PHYS_DEF_ITEMS = ['不祥征兆','反伤刺甲','冰霜冲击','极寒风暴','霸者重装','红莲斗篷','暴烈之甲','冰痕之握','复活甲','贤者的庇护','永夜守护','怒龙剑盾','旭日初光'];
  var MAG_DEF_ITEMS  = ['魔女斗篷','永夜守护','不死鸟之眼','破魔刀','贤者的庇护','怒龙剑盾','抗魔披风'];
  var LIFESTEAL_ITEMS= ['泣血之刃','末世','噬神之书','制裁之刃','血族之书','血魂刃','炽热支配'];
  var ATKSPD_ITEMS   = ['影刃','闪电匕首','急速战靴','末世','逐日之弓','破晓','仁者破晓','寒霜袭侵','迅疾·日渊','幽影袖箭'];
  var CRIT_ITEMS     = ['无尽战刃','宗师之力','影刃','逐日之弓','穿云弓','破晓','仁者破晓','幽影袖箭'];

  function sumStats(itemNames) {
    var t = { atk:0, ap:0, pd:0, md:0, hp:0, as:0, crit:0, ls:0, sv:0, cdr:0, ms:0 };
    (itemNames || []).forEach(function (n) {
      var it = ITEM_MAP[n]; if (!it || !it.stats) return;
      for (var k in t) if (it.stats[k]) t[k] += it.stats[k];
    });
    return t;
  }

  function isMagicHero(hero, role) {
    if (hero) return hero.dmg === 'm' || hero.dmg === 'x';
    return role === 'mage' || role === 'sup';
  }

  /**
   * enemyBuilds: [{ hero:'伽罗', items:['无尽战刃', ...] }, ...]
   * 返回 { agg, notes:[{item, why, tag}], proj }
   */
  function counterEnemy(enemyBuilds, role, hero) {
    enemyBuilds = (enemyBuilds || []).filter(function (e) { return e && e.items && e.items.length; });
    if (!enemyBuilds.length) return null;

    var agg = { atk:0, ap:0, pd:0, md:0, hp:0, as:0, crit:0, ls:0, sv:0, cdr:0, ms:0 };
    var allNames = [];
    enemyBuilds.forEach(function (e) {
      var t = sumStats(e.items);
      for (var k in agg) agg[k] += t[k];
      allNames = allNames.concat(e.items);
    });

    var magicSelf = isMagicHero(hero, role);
    var physSelf  = !magicSelf;

    function has(names) {
      for (var i = 0; i < names.length; i++) if (allNames.indexOf(names[i]) >= 0) return names[i];
      return null;
    }
    function countOf(names) {
      var n = 0;
      names.forEach(function (x) { if (allNames.indexOf(x) >= 0) n++; });
      return n;
    }

    var notes = [];
    function add(item, why, tag, w) { notes.push({ item:item, why:why, tag:tag||'', w:w||50 }); }

    // ---- 1. 敌方整体堆物防 → 你要穿透 ----
    var pdCount = 0;
    enemyBuilds.forEach(function (e) {
      var t = sumStats(e.items);
      if (t.pd >= 250) pdCount++;
    });
    if (pdCount >= 2 && physSelf) {
      add(role === 'adc' ? '仁者破晓' : '碎星锤', '对面 ' + pdCount + ' 人堆了物防（' + Math.round(agg.pd) + ' 点合计），固定穿透不够用', '破甲', 95);
    }

    // ---- 2. 敌方整体堆法防 → 你要法穿 ----
    var mdCount = 0;
    enemyBuilds.forEach(function (e) {
      var t = sumStats(e.items);
      if (t.md >= 250) mdCount++;
    });
    if (mdCount >= 2 && magicSelf) {
      add('虚无法杖', '对面 ' + mdCount + ' 人出了法防装（' + Math.round(agg.md) + ' 点合计），法穿必须提前', '法穿', 95);
    } else if (mdCount >= 1 && magicSelf) {
      add('日暮之流', '对面已有法防装，先补一件法穿过渡', '法穿', 78);
    }

    // ---- 3. 敌方物理输出猛 → 你堆物防 ----
    var physThreat = 0;
    enemyBuilds.forEach(function (e) {
      var h = HERO_MAP[e.hero];
      var t = sumStats(e.items);
      if (h && h.dmg === 'p' && t.atk >= 200) physThreat++;
      else if (t.crit >= 30) physThreat++;
    });
    if (physThreat >= 2) {
      add('不祥征兆', '对面 ' + physThreat + ' 个物理核心已成型，物防 + 减攻速一件顶两件', '物防', 92);
    } else if (physThreat === 1) {
      add('反伤刺甲', '对面物理核心起来了，反伤能让他的输出回敬自己', '物防', 80);
    }

    // ---- 4. 敌方法术输出猛 → 你堆魔抗 ----
    var apThreat = 0;
    enemyBuilds.forEach(function (e) {
      var h = HERO_MAP[e.hero];
      var t = sumStats(e.items);
      if (h && (h.dmg === 'm' || h.dmg === 'x') && t.ap >= 300) apThreat++;
    });
    if (apThreat >= 2) {
      add('魔女斗篷', '对面 ' + apThreat + ' 个法系输出成型，一件魔女能吃掉约三成法伤', '魔抗', 92);
    } else if (apThreat === 1) {
      add('永夜守护', '对面法术核心已成型，永夜兼具魔抗和回复', '魔抗', 80);
    }

    // ---- 5. 敌方吸血 → 你出重伤 ----
    if (agg.ls >= 20 || agg.sv >= 20 || has(LIFESTEAL_ITEMS)) {
      add(magicSelf ? '梦魇之牙' : '制裁之刃',
          '对面吸血合计 ' + Math.round(agg.ls + agg.sv) + '%，不压制回血你打不动',
          '重伤', 90);
    }

    // ---- 6. 敌方攻速流 → 减攻速 ----
    if (countOf(ATKSPD_ITEMS) >= 2 || agg.as >= 60) {
      add('不祥征兆', '对面攻速装 ' + countOf(ATKSPD_ITEMS) + ' 件（合计 ' + Math.round(agg.as) + '% 攻速），减攻速直接砍他的输出来', '减速', 86);
    }

    // ---- 7. 特定装备的直接克制 ----
    if (has(['反伤刺甲'])) {
      add(physSelf ? '纯净苍穹' : '辉月',
          '对面出了反伤刺甲：你是普攻型，越打自己越疼——纯净苍穹的免伤能挡掉反噬',
          '针对反伤', 84);
    }
    if (has(['贤者的庇护','名刀·司命','血魔之怒'])) {
      add(role === 'adc' || role === 'ass' ? '破军' : '碎星锤',
          '对面有复活甲/名刀/血魔这套保命链，你的斩杀线要再高一点，不然总是差一口气',
          '斩杀线', 72);
    }
    if (has(['霸者重装'])) {
      add(role === 'adc' ? '仁者破晓' : (magicSelf ? '虚无法杖' : '碎星锤'),
          '对面霸者重装血量堆得很厚，百分比穿透才打得动',
          '破坦', 76);
    }
    if (has(['魔女斗篷','永夜守护']) && magicSelf) {
      add('虚无法杖', '对面已经出魔女/永夜，你的法伤会被砍掉一大块，法穿要跟上', '法穿', 82);
    }
    if (has(['极寒风暴','不祥征兆']) && (role === 'adc')) {
      add('逐日之弓', '对面双减攻速，射手别硬拼平A，逐日拉开距离打', '走位', 70);
    }

    // 去重（同名装备保留权重最高的理由）
    var seen = {}, uniq = [];
    notes.sort(function (a, b) { return b.w - a.w; });
    notes.forEach(function (n) { if (!seen[n.item]) { seen[n.item] = 1; uniq.push(n); } });

    // 预测：对面平均坦度
    var perEnemyHp = agg.hp / enemyBuilds.length;
    var proj = {
      enHpAvg: Math.round(perEnemyHp),
      enPd: Math.round(agg.pd),
      enMd: Math.round(agg.md),
      enAtk: Math.round(agg.atk),
      enAp: Math.round(agg.ap),
      count: enemyBuilds.length
    };

    return { agg:agg, proj:proj, notes:uniq.slice(0, 6) };
  }

  return {
    HEROES:HEROES, HERO_MAP:HERO_MAP, ROLES:ROLES, ROLE_ORDER:ROLE_ORDER,
    TAGCN:TAGCN, ITEM_ICON:ITEM_ICON, ALIAS:ALIAS,
    parseHeroes:parseHeroes, analyze:analyze,
    ITEM_DATA:ITEM_DATA, ITEM_MAP:ITEM_MAP, sumStats:sumStats, counterEnemy:counterEnemy
  };
});
