// Month-order structure: 子平真詮「論用神」「論用神變化」「論建祿月劫」.
const gs='甲乙丙丁戊己庚辛壬癸';
const hidden={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙戊庚',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'};
export function tenGodOf(day,stem){
 const d=gs.indexOf(day),s=gs.indexOf(stem);if(d<0||s<0)throw Error('天干無效');
 const relation=(Math.floor(s/2)-Math.floor(d/2)+5)%5,same=d%2===s%2;
 return [['比肩','劫財'],['食神','傷官'],['偏財','正財'],['七殺','正官'],['偏印','正印']][relation][same?0:1];
}
export function analyseBazi(rows){
 if(rows?.length!==4||rows.some(x=>!gs.includes(x[1]?.[0])||!hidden[x[1]?.[1]]))throw Error('四柱不完整，不能取格');
 const day=rows[2][1][0],month=rows[1][1][1],qi=[...hidden[month]],principal=qi[0];
 const visible=rows.flatMap(([pillar,gz],i)=>i===2?[]:[{pillar,stem:gz[0],god:tenGodOf(day,gz[0])}]);
 const exposed=qi.map(stem=>({stem,god:tenGodOf(day,stem),pillars:visible.filter(x=>x.stem===stem).map(x=>x.pillar)}));
 const lu={甲:'寅',乙:'卯',丙:'巳',丁:'午',戊:'巳',己:'午',庚:'申',辛:'酉',壬:'亥',癸:'子'},blade={甲:'卯',丙:'午',戊:'午',庚:'酉',壬:'子'};
 const eligible=exposed.filter(x=>x.pillars.length&&!['比肩','劫財'].includes(x.god));
 let structure;
 if(month===lu[day])structure={name:'建祿月',basis:`${day}祿在${month}，月支正值臨官。`,use:'月令比劫不直接當財官印食之用；另看透出的財、官殺、食傷及印與全局配合。',candidates:[],certainty:'月支條件成立；成格另核'};
 else if(month===blade[day])structure={name:'陽刃月',basis:`陽干${day}生${month}月，符合本版五陽干月刃表。`,use:'先分官殺制刃、食傷洩秀等配合；不能將陽刃等同暴力或必然災禍。',candidates:[],certainty:'月支條件成立；制化另核'};
 else if(['比肩','劫財'].includes(tenGodOf(day,principal)))structure={name:tenGodOf(day,principal)==='劫財'?'月劫':'比肩當令',basis:`月支${month}本氣${principal}為${tenGodOf(day,principal)}，但不符合本版建祿或五陽干月刃條件。`,use:'此處不強立普通八格，也不將陰干月劫混作陽刃。另看財官食印配合。',candidates:[],certainty:'月令分類；未審成格'};
 else {
  const main=eligible.find(x=>x.stem===principal),options=main?[main]:eligible.length?eligible:[exposed[0]];
  const candidates=options.map(x=>({stem:x.stem,god:x.god,name:x.god+'格',exposed:x.pillars.length>0,pillars:x.pillars}));
  structure={name:candidates.map(x=>x.name).join('／')+'候選',basis:main?`月令本氣${principal}透於${main.pillars.join('、')}。`:eligible.length?`本氣${principal}未透，月令其他藏干${eligible.map(x=>x.stem).join('、')}透出；多透時保留並列。`:`月令藏干未有財官印食等透出，暫以本氣${principal}（${tenGodOf(day,principal)}）作起點。`,use:'此處用神指月令立格之用，與扶抑喜神、寒暖調候用字分開；未判格局成敗。',candidates,certainty:options.length>1?'多個候選，不能單一定格':'立格線索，未審全局成敗'};
 }
 const support=rows.flatMap(([pillar,gz])=>[...hidden[gz[1]]].filter(g=>['比肩','劫財','正印','偏印'].includes(tenGodOf(day,g))).map(stem=>({pillar,branch:gz[1],stem,god:tenGodOf(day,stem),qi:hidden[gz[1]][0]===stem?'本氣':'藏氣'})));
 const combinations=[['食神','七殺','食神與七殺同透','可檢查食神制殺，但須食神有力、七殺有根且不被偏印奪食；同透本身不等於成格。'],['七殺','正印','七殺與正印同透','可檢查殺印相生，須看印能否承殺生身、財是否破印及日主承受。'],['傷官','正官','傷官與正官同透','要分傷官是否有制、官星是否受損及印財通關，不能一見二字就斷凶。'],['食神','偏財','食神與偏財同透','可檢查食神生財，仍須看根氣、日主承載及比劫奪財。'],['正官','正印','正官與正印同透','可檢查官印相生；財是否破印、傷官是否損官須分開核對。'],['偏印','食神','偏印與食神同透','只列梟食競存線索，須分偏印是否真奪食及有無財制，不能直接套作災禍。']];
 const patterns=combinations.filter(([a,b])=>visible.some(x=>x.god===a)&&visible.some(x=>x.god===b)).map(([a,b,name,condition])=>({name,evidence:visible.filter(x=>[a,b].includes(x.god)),condition}));
 return {day,month,principal,principalGod:tenGodOf(day,principal),exposed,visible,support,structure,patterns,sources:['https://www.donglishuzhai.net/chapter/3721.html','https://www.donglishuzhai.net/chapter/3722.html']};
}
