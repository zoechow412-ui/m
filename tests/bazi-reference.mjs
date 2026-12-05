import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {calculateBazi,branchRelations} from '../bazi-engine.js';
const c={};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('public/lunar.js','utf8'),c);
// Fixed expected values, not a second call to the implementation under test.
// Source: 6tail/lunar-javascript __tests__/EightChar.test.js
const examples=[
 [[2005,12,23,8,37],['乙酉','戊子','辛巳','壬辰']],
 [[1988,2,15,23,30],['戊辰','甲寅','庚子','戊子']],
 [[1988,2,15,22,30],['戊辰','甲寅','庚子','丁亥']],
 [[1988,2,2,22,30],['丁卯','癸丑','丁亥','辛亥']],
 [[1999,6,7,9,11],['己卯','庚午','庚寅','辛巳']]
];
for(const [input,expected] of examples){const [year,month,day,hour,minute]=input;const r=calculateBazi({year,month,day,hour,minute,gender:'female'},{Solar:c.Solar});assert.deepEqual(r.rows.map(x=>x[1]),expected);}
const profile={year:1990,month:5,day:15,hour:12,minute:0,gender:'female'};
const at=iso=>calculateBazi(profile,{Solar:c.Solar,now:new Date(iso)});
assert.match(at('2023-01-01T00:00:00+08:00').luck,/戊寅/);
assert.match(at('2023-07-02T13:59:59+08:00').luck,/戊寅/);
assert.match(at('2023-07-02T14:00:00+08:00').luck,/丁丑/);
assert.match(at('1991-01-01T00:00:00+08:00').luck,/尚未交/);
for(const [kind,pairs] of Object.entries({六合:['子丑','寅亥','卯戌','辰酉','巳申','午未'],六沖:['子午','丑未','寅申','卯酉','辰戌','巳亥'],六害:['子未','丑午','寅巳','卯辰','申亥','酉戌']}))for(const pair of pairs)assert.ok(branchRelations([['年柱','甲'+pair[0]],['月柱','乙'+pair[1]]]).some(x=>x.type===kind));
assert.ok(branchRelations([['年柱','甲午'],['月柱','乙午']]).some(x=>x.type==='自刑'));
assert.ok(!branchRelations([['年柱','甲午']]).some(x=>x.type==='自刑'));
assert.throws(()=>calculateBazi({...profile,month:2,day:30},{Solar:c.Solar}),/無效/);
assert.throws(()=>calculateBazi({...profile,hour:undefined},{Solar:c.Solar}),/完整/);
console.log('PASS five fixed upstream pillar fixtures, exact luck boundary, all six combinations/clashes/harms, self-punishment multiplicity and invalid inputs');
