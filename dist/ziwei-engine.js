import {validateBirth} from './bazi-engine.js?v=20261206-reading3';
export function calculateZiwei(p,lib,{now=new Date()}={}){
 validateBirth(p);
 if(p.gender==='other')throw Error('此排法需要男／女順逆選項，不會代填');
 if(!lib?.astro?.bySolar)throw Error('紫微排盤套件未載入');
 const timeIndex=p.hour===23?12:Math.floor((p.hour+1)/2);
 const chart=lib.astro.bySolar(`${p.year}-${p.month}-${p.day}`,timeIndex,p.gender==='male'?'男':'女',true,'zh-TW');
 if(chart.palaces?.length!==12)throw Error('紫微結果不足十二宮，不顯示殘缺盤作完整結果');
 const palaces=chart.palaces.map(x=>{
  const starDetails=[...(x.majorStars||[]),...(x.minorStars||[]),...(x.adjectiveStars||[])].map(s=>({name:s.name||String(s),type:s.type||null,brightness:s.brightness||null,mutagen:s.mutagen||null}));
  return {index:x.index,name:x.name,stars:starDetails.map(s=>s.name),starDetails,heavenlyStem:x.heavenlyStem,earthlyBranch:x.earthlyBranch,isBodyPalace:!!x.isBodyPalace,decadal:x.decadal?{...x.decadal,range:[...x.decadal.range]}:null};
 });
 const find=name=>palaces.find(x=>x.name===name||x.name===name+'宮');
 const mutagens=palaces.flatMap(x=>x.starDetails.filter(s=>s.mutagen).map(s=>({palace:x.name,star:s.name,mutagen:s.mutagen})));
 const current=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Hong_Kong',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,Number(x.value)]));
 const referenceDate=[current.year,current.month,current.day].join('-'),targetTimeIndex=current.hour===23?12:Math.floor((current.hour+1)/2);
 const birthKey=p.year*10000+p.month*100+p.day,currentKey=current.year*10000+current.month*100+current.day;
 let periods=null;
 if(currentKey>=birthKey){
  const h=chart.horoscope(referenceDate,targetTimeIndex),transforms=['祿','權','科','忌'];
  const scopes=['decadal','yearly','monthly'].map(key=>{
   const scope=h[key];
   if(!scope||scope.palaceNames?.length!==12||scope.index<0||scope.index>11)throw Error('運限資料不完整，不能顯示為完整運盤');
   const changes=(scope.mutagen||[]).map((star,i)=>({star,mutagen:transforms[i],palace:palaces.find(x=>x.stars.includes(star))?.name||'未定位'}));
   return {key,name:scope.name,stem:scope.heavenlyStem,branch:scope.earthlyBranch,index:scope.index,natalPalace:palaces[scope.index].name,ageRange:key==='decadal'&&!scope.name.includes('童')?palaces[scope.index].decadal?.range:null,mutagens:changes,palaces:palaces.map((x,i)=>({index:i,natalName:x.name,name:scope.palaceNames[i],stars:(scope.stars?.[i]||[]).map(s=>s.name),mutagens:changes.filter(s=>s.palace===x.name)}))};
  });
  periods={referenceDate,referenceTime:`${String(current.hour).padStart(2,'0')}:${String(current.minute).padStart(2,'0')}`,lunarDate:h.lunarDate,nominalAge:h.age.nominalAge,scopes};
 }
 const config=lib.astro.getConfig?.()||{};
return {chart,palaces,periods,ming:find('命宮')||find('命'),guan:find('官祿'),cai:find('財帛'),couple:find('夫妻'),body:palaces.find(x=>x.isBodyPalace),mutagens,yearStem:String(chart.chineseDate||'')[0]||null,conventions:{timeIndex,clock:'出生地民用鐘面，無真太陽時修正；運限取香港即時日期',leapMonth:'fixLeap=true：閏月十五日後按下月安命',school:'iztro 2.6.5 官方固定版本；預設安星與四化表',boundaries:`本命年界：${config.yearDivide==='exact'?'立春':'農曆正月初一'}；運限干支：${config.horoscopeDivide==='exact'?'節氣精確界':'套件普通界'}；虛歲：${config.ageDivide==='birthday'?'農曆生日增歲':'正月初一增歲'}；晚子時：${config.dayDivide==='current'?'歸當日':'歸次日'}`,sourceChineseDate:chart.chineseDate},status:'本命與當前大限、流年、流月；運限不是事件保證'};
}
