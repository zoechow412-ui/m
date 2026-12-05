const fs=require('node:fs'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
const Astronomy=require('../public/astronomy.browser.min.js');
const src=fs.readFileSync('rebuild.js','utf8'),c=vm.createContext({window:{Astronomy},Date,Intl});
vm.runInContext(src.slice(src.indexOf('const signs='),src.indexOf('const trigram=')),c);
const reference=JSON.parse(execFileSync('C:/Users/user/.codex/skills/vedic-astro/runtime-py311/python.exe',['tests/vedic-reference.py'],{encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf-8'}}));
const distance=(a,b)=>Math.abs((a-b+540)%360-180),ids=[0,1,3,5,2,4,6],report=[];
for(const fixture of reference){const [year,month,day]=fixture.date.split('-').map(Number);c.p={year,month,day,hour:12,minute:0,place:'香港'};const r=vm.runInContext('indianCalc(p)',c);if(r.error)throw Error(r.error);report.push({date:fixture.date,ascError:distance(Number(r.asc),fixture.asc),planetErrors:r.planets.map((p,i)=>({planet:p.label,errorDegrees:distance(p.lon,fixture.positions[ids[i]])}))});}
console.log(JSON.stringify(report,null,2));
if(report.some(x=>x.ascError>.1||x.planetErrors.some(p=>p.errorDegrees>.1)))process.exitCode=1;
