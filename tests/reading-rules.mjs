import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {analyseBazi,tenGodOf} from '../bazi-analysis.js';
import {calculateBazi} from '../bazi-engine.js';
import {calculateZiwei} from '../ziwei-engine.js';
const c={};c.self=c;c.window=c;vm.createContext(c);
for(const file of ['public/lunar.js','public/iztro.min.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const rows=(day,month,year='壬子',hour='癸亥')=>[['年柱',year],['月柱',month],['日柱',day+'辰'],['時柱',hour]];
for(const [day,branch] of Object.entries({甲:'寅',乙:'卯',丙:'巳',丁:'午',戊:'巳',己:'午',庚:'申',辛:'酉',壬:'亥',癸:'子'}))assert.equal(analyseBazi(rows(day,'甲'+branch)).structure.name,'建祿月');
for(const [day,branch] of Object.entries({甲:'卯',丙:'午',戊:'午',庚:'酉',壬:'子'}))assert.equal(analyseBazi(rows(day,'甲'+branch)).structure.name,'陽刃月');
assert.equal(analyseBazi(rows('乙','丙寅')).structure.name,'月劫');
const a=analyseBazi(rows('甲','己巳','丙子','戊午'));
assert.equal(a.structure.name,'食神格候選');assert.ok(a.structure.basis.includes('本氣丙'));
// Multiple non-principal month stems remain candidates instead of silently choosing one.
const multiple=analyseBazi(rows('丙','乙辰','戊子','癸亥'));
assert.equal(multiple.structure.candidates.length,1); // 戊 is principal, so it takes precedence.
const pair=analyseBazi(rows('甲','丙辰','乙子','癸亥'));
assert.equal(pair.structure.candidates.length,1); // 比劫 is not an ordinary eight-pattern candidate.
assert.equal(pair.structure.candidates[0].stem,'癸');
assert.equal(tenGodOf('甲','癸'),'正印');assert.equal(tenGodOf('甲','己'),'正財');
const p={year:1990,month:5,day:15,hour:12,minute:0,gender:'female'};
assert.throws(()=>calculateBazi({...p,timeKnown:false},{Solar:c.Solar}),/不能以中午/);
assert.throws(()=>calculateZiwei({...p,timeKnown:false},c.iztro),/不能以中午/);
const before=calculateBazi(p,{Solar:c.Solar,now:new Date('2024-02-04T12:00:00+08:00')});
const after=calculateBazi(p,{Solar:c.Solar,now:new Date('2024-02-04T22:00:00+08:00')});
assert.equal(before.flow.year,'癸卯');assert.equal(after.flow.year,'甲辰');assert.equal(before.flow.month,'乙丑');assert.equal(after.flow.month,'丙寅');
// Fixed conventional four-transformations table, independent of the adapter.
const table={甲:'廉貞 破軍 武曲 太陽',乙:'天機 天梁 紫微 太陰',丙:'天同 天機 文昌 廉貞',丁:'太陰 天同 天機 巨門',戊:'貪狼 太陰 右弼 天機',己:'武曲 貪狼 天梁 文曲',庚:'太陽 武曲 太陰 天同',辛:'巨門 太陽 文曲 文昌',壬:'天梁 紫微 左輔 武曲',癸:'破軍 巨門 太陰 貪狼'};
for(let i=0;i<10;i++){
 const result=calculateZiwei({...p,year:1984+i},c.iztro,{now:new Date('2026-12-06T12:00:00+08:00')});
 const stem='甲乙丙丁戊己庚辛壬癸'[i];
 assert.equal(result.mutagens.slice().sort((a,b)=>'祿權科忌'.indexOf(a.mutagen)-'祿權科忌'.indexOf(b.mutagen)).map(x=>x.star).join(' '),table[stem]);
 for(const scope of result.periods.scopes){assert.equal(scope.palaces.length,12);assert.equal(new Set(scope.palaces.map(x=>x.name)).size,12);assert.equal(scope.mutagens.map(x=>x.star).join(' '),table[scope.stem]);assert.ok(scope.mutagens.every(x=>x.palace!=='未定位'));}
}
const current=calculateZiwei(p,c.iztro,{now:new Date('2026-12-06T12:00:00+08:00')});
assert.equal(current.periods.nominalAge,37);assert.equal(current.periods.referenceDate,'2026-12-6');
assert.equal(current.periods.scopes.find(x=>x.key==='yearly').stem,'丙');
const child=calculateZiwei({...p,year:2026,month:1,day:1},c.iztro,{now:new Date('2026-12-06T12:00:00+08:00')});
const childPeriod=child.periods.scopes[0];if(childPeriod.name.includes('童'))assert.equal(childPeriod.ageRange,null);
assert.equal(calculateZiwei({...p,year:2030},c.iztro,{now:new Date('2026-12-06T12:00:00+08:00')}).periods,null);
// Fixed upstream fixture, not expectations obtained by calling the adapter twice.
// SylarLong/iztro src/__tests__/astro/astro.test.ts, blob 8d86d1da1006fda97d4dc190d0e7f3ad42edad72.
const golden=calculateZiwei({year:2000,month:8,day:16,hour:3,minute:12,gender:'female'},c.iztro,{now:new Date('2023-08-19T03:12:00+08:00')});
assert.equal(golden.chart.chineseDate,'庚辰 甲申 丙午 庚寅');
assert.equal(golden.chart.earthlyBranchOfSoulPalace,'午');assert.equal(golden.chart.earthlyBranchOfBodyPalace,'戌');assert.equal(golden.chart.fiveElementsClass,'木三局');
assert.equal(golden.periods.nominalAge,24);
assert.deepEqual(golden.periods.scopes.map(x=>[x.index,x.stem,x.branch]),[[2,'庚','辰'],[1,'癸','卯'],[3,'庚','申']]);
assert.deepEqual(Array.from(golden.periods.scopes[0].palaces,x=>x.name),['夫妻','兄弟','命宮','父母','福德','田宅','官祿','僕役','遷移','疾厄','財帛','子女']);
assert.deepEqual(Array.from(golden.periods.scopes[1].palaces,x=>x.name),['兄弟','命宮','父母','福德','田宅','官祿','僕役','遷移','疾厄','財帛','子女','夫妻']);
// Upstream 2.6.4 correction: forward late-Zi carries lunar month/year/leap status together.
for(const date of [[1996,8,13],[2025,1,28],[2025,7,24],[2025,8,22]]){
 const [year,month,day]=date,next=c.Solar.fromYmd(year,month,day).next(1);
 const late=calculateZiwei({year,month,day,hour:23,minute:30,gender:'female'},c.iztro);
 const early=calculateZiwei({year:next.getYear(),month:next.getMonth(),day:next.getDay(),hour:0,minute:30,gender:'female'},c.iztro);
 assert.equal(late.chart.lunarDate,early.chart.lunarDate);assert.equal(late.chart.fiveElementsClass,early.chart.fiveElementsClass);
 assert.equal(JSON.stringify(late.palaces),JSON.stringify(early.palaces));
}
console.log('PASS month-order rules, unknown-hour rejection, solar-term flow boundaries, fixed ten-stem transformations, 12 transit-palace permutations, childhood and pre-birth handling');
