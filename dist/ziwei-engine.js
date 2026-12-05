import {validateBirth} from './bazi-engine.js';
export function calculateZiwei(p,lib){
 validateBirth(p);
 if(p.gender==='other')throw Error('此排法需要男／女順逆選項，不會代填');
 if(!lib?.astro?.bySolar)throw Error('紫微排盤套件未載入');
 const timeIndex=p.hour===23?12:Math.floor((p.hour+1)/2);
 const chart=lib.astro.bySolar(`${p.year}-${p.month}-${p.day}`,timeIndex,p.gender==='male'?'男':'女',true,'zh-TW');
 if(chart.palaces?.length!==12)throw Error('紫微結果不足十二宮，不顯示殘缺盤作完整結果');
 const palaces=chart.palaces.map(x=>{
  const starDetails=[...(x.majorStars||[]),...(x.minorStars||[]),...(x.adjectiveStars||[])].map(s=>({name:s.name||String(s),type:s.type||null,brightness:s.brightness||null,mutagen:s.mutagen||null}));
  return {name:x.name,stars:starDetails.map(s=>s.name),starDetails,heavenlyStem:x.heavenlyStem,earthlyBranch:x.earthlyBranch,isBodyPalace:!!x.isBodyPalace,decadal:x.decadal?{...x.decadal,range:[...x.decadal.range]}:null};
 });
 const find=name=>palaces.find(x=>x.name===name||x.name===name+'宮');
 const mutagens=palaces.flatMap(x=>x.starDetails.filter(s=>s.mutagen).map(s=>({palace:x.name,star:s.name,mutagen:s.mutagen})));
 return {chart,palaces,ming:find('命宮')||find('命'),guan:find('官祿'),cai:find('財帛'),couple:find('夫妻'),body:palaces.find(x=>x.isBodyPalace),mutagens,yearStem:String(chart.chineseDate||'')[0]||null,conventions:{timeIndex,clock:'當地民用鐘面，無真太陽時修正',leapMonth:'fixLeap=true，沿用本地 iztro 預設閏月規則',school:'本地固定版本 iztro 預設；未混入其他四化表',sourceChineseDate:chart.chineseDate},status:'本命星曜與生年四化；未據此完成個人事件預測'};
}
