const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code='const baziStructure=(()=>{'+fs.readFileSync('bazi-structure.js','utf8').replace(/export /g,'')+';return baziStructure;})();\n'+fs.readFileSync('chart-explorer.js','utf8').replace(/^import .*;\r?\n/gm,'').replace(/export /g,'');
const ctx={};vm.createContext(ctx);vm.runInContext(code+';this.api={chartExplorer,tenGod,houseOf,houses,planets,qimenDefs};',ctx);const {chartExplorer,tenGod,houseOf,houses,planets,qimenDefs}=ctx.api;
let checks=0;function test(name,f){f();checks++;console.log('PASS '+name);}
test('Ziwei life-palace four axes exclude spouse and include migration',()=>{
 const result=chartExplorer('ziwei',{palaces:[{name:'命宮',stars:['天梁']},{name:'財帛',stars:['太陽']},{name:'官祿',stars:['天機']},{name:'遷移',stars:['紫微']}]},{},{term:(l)=>l,section:(t,b)=>`<section>${t}${b}</section>`,esc:String,topic:'家庭',legacy:'<section class="reading-section"><h4>三方四正｜交叉作用</h4>夫妻宮：錯誤</section>'});
 assert.ok(!result.includes('夫妻宮：錯誤'));assert.ok(result.includes('遷移：紫微'));
});
test('Twelve distinct house meanings',()=>{assert.equal(houses.length,12);assert.equal(new Set(houses.map(x=>x[1])).size,12);});
test('Whole sign boundaries and wrap',()=>{assert.equal(houseOf(0,359),2);assert.equal(houseOf(359,359),1);assert.equal(houseOf(29.999,0),1);assert.equal(houseOf(30,0),2);});
test('All ten gods exist for every day master',()=>{for(const d of '甲乙丙丁戊己庚辛壬癸')assert.equal(new Set([...'甲乙丙丁戊己庚辛壬癸'].map(t=>tenGod(d,t))).size,10);});
const records=[];const ui={term:(l,d,k)=>{records.push({l,d,k});return `<button data-term="${k||l}">${l}</button>`;},section:(t,b)=>`<section><h4>${t}</h4>${b}</section>`,esc:s=>String(s??'').replaceAll('<','&lt;'),topic:'感情',legacy:'<p>舊內容</p>'};
const indian={asc:286.95,ascSign:'摩羯座',nak:'Shatabhisha',planets:Object.keys(planets).map((label,i)=>({label,lon:i*45,sign:'測試座',degree:'1.00'})),active:null};
test('Indian report has twelve house controls and seven planet controls',()=>{records.length=0;chartExplorer('indian',indian,{},ui);assert.equal(records.filter(x=>x.k?.startsWith('india-house-')).length,12);for(const l of Object.keys(planets))assert.ok(records.find(x=>x.l===l&&x.d.includes('今次實際位置')));});
test('Every Indian house details contain actual placement and distinct check',()=>{const h=records.filter(x=>x.k?.startsWith('india-house-'));for(const r of h)assert.ok(r.d.includes('今次落入七曜'));assert.equal(new Set(h.map(x=>x.d)).size,12);});
test('Qimen includes central palace even if upstream display order only has eight',()=>{records.length=0;chartExplorer('qimen',{chart:{baseOrder:['1'],raw:{diPan:{1:'甲',5:'辛'},baMen:{1:'开门'},jiuXing:{1:'天蓬'},baShen:{1:'腾蛇'}},info:{}}},{},ui);assert.equal(records.filter(x=>x.k?.startsWith('qimen-palace-')).length,9);assert.ok(records.some(x=>x.l==='開門'&&x.d.includes('開展')));assert.ok(records.some(x=>x.l==='螣蛇'&&x.d.includes('疑慮')));});
test('Qimen symbols have distinct definitions, original alternate names preserved',()=>{assert.notEqual(qimenDefs.朱雀,qimenDefs.玄武);assert.notEqual(qimenDefs.勾陳,qimenDefs.白虎);assert.ok(qimenDefs.禽芮);});
test('Bazi actual stems and hidden stems produce interactive ten gods',()=>{records.length=0;chartExplorer('bazi',{rows:[['年柱','己巳'],['月柱','丙子'],['日柱','丁卯'],['時柱','乙巳']],dayGan:'丁',dayElement:'火',counts:{火:4},relations:[],luck:'測試',evidence:'測試'}, {},ui);assert.ok(records.some(x=>x.l==='偏印'));assert.ok(records.some(x=>x.l.startsWith('庚 · ')));});
test('Uncalculated fixed prediction windows and psychological claim removed',()=>{const html=chartExplorer('ziwei',{}, {},{...ui,legacy:'<p>你表面上好強，但其實怕輸。</p><section class="reading-section"><h4>可能時間窗口</h4><p>未來60日</p></section>'});assert.ok(!html.includes('未來60日'));assert.ok(!html.includes('怕輸'));});
test('User question is escaped',()=>{const html=chartExplorer('indian',indian,{}, {...ui,topic:'<img src=x onerror=alert(1)>'});assert.ok(!html.includes('<img'));});
global.self=global;const iztro=require('../public/iztro.min.js');const source=fs.readFileSync('rebuild.js','utf8');const starDefs=vm.runInNewContext('('+source.match(/const ziweiDeepStar=(\{[\s\S]*?\n\});/)[1]+')');
test('Hexagram methods expose three distinct calculated diagrams',()=>{records.length=0;const r={upper:1,lower:8,moving:2,main:'天地否',mutual:'風山漸',changed:'天水訟',mainText:{judgement:'甲',explain:'第一'},mutualText:{judgement:'乙',explain:'第二'},changedText:{judgement:'丙',explain:'第三'},basis:'香港即刻'};chartExplorer('meihua',r,{},ui);for(const l of ['本卦 · 天地否','互卦 · 風山漸','變卦 · 天水訟'])assert.ok(records.some(x=>x.l===l));});
test('Liuren keeps one final outcome and interactive month/day/hour trace',()=>{records.length=0;chartExplorer('liuren',{god:'留連',month:9,day:16,hour:3,positions:[2,5,1],names:['大安','留連','速喜','赤口','小吉','空亡']},{},ui);assert.ok(records.some(x=>x.l==='留連'));assert.ok(records.some(x=>x.l==='月上落點 · 速喜'));assert.ok(records.some(x=>x.l==='最終落宮 · 留連'));});
test('240 Ziwei charts: all actual natal stars have their own description',()=>{const names=new Set();for(let year=1980;year<2000;year++)for(let h=0;h<12;h++){const c=iztro.astro.bySolar(`${year}-4-12`,h,'女',true,'zh-TW');assert.equal(c.palaces.length,12);for(const p of c.palaces)for(const s of [...p.majorStars,...p.minorStars,...p.adjectiveStars]){assert.ok(starDefs[s.name],s.name);names.add(s.name);}}assert.equal(names.size,66);assert.equal(new Set([...names].map(n=>starDefs[n])).size,66);});
test('Ziwei term payload preserves chart position brightness and transformation',()=>{
 records.length=0;
 chartExplorer('ziwei',{palaces:[{name:'財帛',stars:['太陰'],starDetails:[{name:'太陰',brightness:'廟',mutagen:'科'}]}],mutagens:[{palace:'財帛',star:'太陰',mutagen:'科'}]}, {},{...ui,starDetail:()=> '一般星性'});
 const actual=records.find(x=>x.l==='太陰');assert.ok(actual.d.includes('財帛宮'));assert.ok(actual.d.includes('亮度廟'));assert.ok(actual.d.includes('四化科'));
 const core=fs.readFileSync('rebuild.js','utf8');assert.ok(!core.includes("$('#termBody').textContent=detail;"));
 assert.ok(!fs.readFileSync('dist/office.js','utf8').includes('ziweiDeepStar[t.label]||t.explanation'));
});
test('Every Ziwei palace has its own opposite and two trines, with transit layering',()=>{
 records.length=0;
 const ps=['命宮','兄弟','夫妻','子女','財帛','疾厄','遷移','僕役','官祿','田宅','福德','父母'].map((name,i)=>({name,stars:['測星'+i],starDetails:[],heavenlyStem:'甲',earthlyBranch:'子'}));
 const r={palaces:ps,periods:{referenceDate:'2026-12-6',referenceTime:'12:00',nominalAge:37,scopes:[{key:'yearly',name:'流年',stem:'丙',branch:'午',natalPalace:'遷移',mutagens:[],palaces:ps.map((p,i)=>({name:ps[(i+6)%12].name,natalName:p.name,stars:[],mutagens:[]}))}]}};
 chartExplorer('ziwei',r,{},ui);
 const details=records.filter(x=>x.k?.startsWith('ziwei-palace-'));
 assert.equal(details.length,12);assert.equal(new Set(details.map(x=>x.d)).size,12);
 for(let i=0;i<12;i++){assert.ok(details[i].d.includes('對宮 '+ps[(i+6)%12].name.replace(/宮$/,'')+'宮'));assert.ok(details[i].d.includes('三合一 '+ps[(i+4)%12].name.replace(/宮$/,'')+'宮'));assert.ok(details[i].d.includes('三合二 '+ps[(i+8)%12].name.replace(/宮$/,'')+'宮'));assert.ok(details[i].d.includes('流年：此位置為'));}
 assert.ok(records.some(x=>x.k==='ziwei-period-yearly'));
});
console.log(JSON.stringify({passed:checks}));
