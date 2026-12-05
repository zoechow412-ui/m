// Calculation adapter, not an astrological prediction model.
// Explicit convention: lunar-javascript EightChar sect 2 (midnight day boundary).
import {analyseBazi,tenGodOf} from './bazi-analysis.js';
const stems='甲乙丙丁戊己庚辛壬癸', branches='子丑寅卯辰巳午未申酉戌亥';
const elements=['木','火','土','金','水'];
const hidden={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙庚戊',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'};
export function validateBirth(p){
 if(p.timeKnown===false)throw Error('未有出生時辰，不能以中午代填完整命盤；請提供已知時辰再排盤');
 for(const key of ['year','month','day','hour','minute'])if(!Number.isInteger(p[key]))throw Error('出生日期時間必須完整，不能用預設值補填');
 if(p.year<1900||p.year>2100||p.month<1||p.month>12||p.day<1||p.day>new Date(Date.UTC(p.year,p.month,0)).getUTCDate()||p.hour<0||p.hour>23||p.minute<0||p.minute>59)throw Error('出生日期或時間無效');
 if(!['male','female','other'].includes(p.gender))throw Error('排盤順逆選項無效');
}
export function branchRelations(rows){
 const out=[],bs=rows.map(x=>x[1][1]);
 const rules={六合:['子丑','寅亥','卯戌','辰酉','巳申','午未'],六沖:['子午','丑未','寅申','卯酉','辰戌','巳亥'],六害:['子未','丑午','寅巳','卯辰','申亥','酉戌'],相刑:['子卯','寅巳','巳申','申寅','丑戌','戌未','未丑'],自刑:['辰辰','午午','酉酉','亥亥']};
 for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++)for(const [type,pairs] of Object.entries(rules))if(pairs.some(pair=>pair===bs[i]+bs[j]||pair===bs[j]+bs[i]))out.push({type,pillars:[rows[i][0],rows[j][0]],branches:bs[i]+bs[j]});
 for(const [type,sets] of Object.entries({三合齊字:['申子辰','亥卯未','寅午戌','巳酉丑'],三會齊字:['寅卯辰','巳午未','申酉戌','亥子丑']}))for(const set of sets)if([...set].every(b=>bs.includes(b)))out.push({type,pillars:rows.filter(x=>set.includes(x[1][1])).map(x=>x[0]),branches:set});
 return out; // Presence only. 合化/成局/吉凶 are NOT inferred.
}
function hkStamp(date){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Hong_Kong',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(date);}
export function calculateBazi(p,{Solar,now=new Date()}={}){
 validateBirth(p);if(!Solar)throw Error('八字曆法引擎未載入');
 const ec=Solar.fromYmdHms(p.year,p.month,p.day,p.hour,p.minute,0).getLunar().getEightChar();ec.setSect(2);
 const rows=[['年柱',ec.getYear(),ec.getYearNaYin()],['月柱',ec.getMonth(),ec.getMonthNaYin()],['日柱',ec.getDay(),ec.getDayNaYin()],['時柱',ec.getTime(),ec.getTimeNaYin()]];
 const dayGan=ec.getDayGan(),dayBranch=ec.getDay().slice(1),counts={木:0,火:0,土:0,金:0,水:0};
 for(const [,gz] of rows){counts[elements[Math.floor(stems.indexOf(gz[0])/2)]]+=2;const branchElement={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};counts[branchElement[gz[1]]]+=1;for(const g of hidden[gz[1]])counts[elements[Math.floor(stems.indexOf(g)/2)]]+=.5;}
 const details=branchRelations(rows),relations=details.map(x=>`${x.pillars.join('／')} ${x.branches}${x.type}`);
 const stamp=hkStamp(now),parts=stamp.match(/\d+/g).map(Number),current=Solar.fromYmdHms(...parts).getLunar().getEightChar();current.setSect(2);
 const flow={referenceDate:stamp,year:current.getYear(),month:current.getMonth(),yearGod:tenGodOf(dayGan,current.getYearGan()),monthGod:tenGodOf(dayGan,current.getMonthGan()),yearRelations:branchRelations([...rows,['流年',current.getYear()]]).filter(x=>x.pillars.includes('流年')),monthRelations:branchRelations([...rows,['流月',current.getMonth()]]).filter(x=>x.pillars.includes('流月'))};
 const analysis=analyseBazi(rows);
 let luck='未提供順逆排法，今次不計大運',luckPeriods=[],startLuck=null,direction=null;
 if(p.gender!=='other'){
  const yun=ec.getYun(p.gender==='male'?1:0,2),start=yun.getStartSolar();startLuck=start.toYmdHms();direction=yun.isForward()?'順排':'逆排';
  const boundary=i=>{const year=start.getYear()+i*10,month=start.getMonth(),day=Math.min(start.getDay(),new Date(Date.UTC(year,month,0)).getUTCDate());return Solar.fromYmdHms(year,month,day,start.getHour(),start.getMinute(),start.getSecond()).toYmdHms();};
  luckPeriods=yun.getDaYun(13).filter(x=>x.getIndex()>0).map(x=>({ganZhi:x.getGanZhi(),start:boundary(x.getIndex()-1),endExclusive:boundary(x.getIndex()),startAge:x.getStartAge(),endAge:x.getEndAge()}));
  const currentStamp=hkStamp(now),current=luckPeriods.find(x=>currentStamp>=x.start&&currentStamp<x.endExclusive);
  luck=current?`${current.ganZhi} · ${current.start} 至 ${current.endExclusive} 前（${direction}；民用鐘面交運）`:currentStamp<startLuck?`尚未交首步大運；計算交運時刻 ${startLuck}（${direction}）`:'超出本次大運列表範圍，不回退第一步';
 }
 return {rows,dayGan,dayBranch,dayElement:elements[Math.floor(stems.indexOf(dayGan)/2)],counts,analysis,flow,strength:'不以字數指定旺衰；格局取月令，扶抑與調候另論',relations,relationDetails:details,luck,luckPeriods,startLuck,direction,conventions:{dayBoundary:'午夜換日，晚子時時干沿用套件規則（sect 2）',yearMonth:'節氣年柱／月柱；不是農曆月份直接套柱',clock:'輸入當地民用鐘面，未做真太陽時校正',yun:'按節起運，getYun sect 2；十年交運日以首交運鐘面周年推進',referenceDate:hkStamp(now)},terms:['四柱','日主','月令','十神','藏干','旺衰','刑沖合害','大運','流年'],evidence:rows.map(x=>x[0]+' '+x[1]).join('／')};
}
