import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import vm from 'node:vm';
import {calculateBazi} from '../bazi-engine.js';
const c={};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('public/lunar.js','utf8'),c);
const cases=[['2005-12-23','08:37'],['1988-02-15','22:30'],['1990-02-03','10:00'],['1990-02-05','10:00'],['2000-02-29','12:00'],['2024-02-04','12:00'],['2024-02-04','22:00']];
for(const [date,time] of cases){
 const output=execFileSync('C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',['C:/Users/user/.codex/skills/bazi/scripts/pai_pan.py','--solar',date,'--hour',time,'--sex','女'],{encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8'}});
 const splitRow=prefix=>output.split(/\r?\n/).find(x=>x.startsWith('| '+prefix+' |')).split('|').slice(2,6).map(x=>x.trim());
 const gs=splitRow('天干'),bs=splitRow('地支'),expected=gs.map((g,i)=>g+bs[i]);
 const [year,month,day]=date.split('-').map(Number),[hour,minute]=time.split(':').map(Number);
 assert.deepEqual(calculateBazi({year,month,day,hour,minute,gender:'female'},{Solar:c.Solar}).rows.map(x=>x[1]),expected,date+' '+time);
}
console.log('PASS 7 independent Python calendar comparisons, including leap day and solar-term date');
