// Local, chart-bound explanations. No generative API or remote birth-data submission.
import {baziStructure} from './bazi-structure.js';
export const planets={
 太陽:['主導、認同與目標','你希望以甚麼身份被看見。工作可核對決策權，家庭可核對誰習慣作主；不是單靠太陽星座判個性。','將想承擔的角色與實際權限分開列出。'],
 月亮:['情緒、習慣與安全感','壓力下慣常怎樣反應，甚麼生活節奏令你安心。感情要核對如何回應需要，家庭要核對照顧及休息安排。','記錄一次令你安心及一次令你繃緊的互動，找出可觀察的差別。'],
 水星:['學習、語言與資訊','如何整理資料、協商及理解訊息。學業看學習方法，工作看交付是否清楚；不是智力分數。','將一項要求重述成對方可以確認的三點。'],
 金星:['價值、吸引與交換','重視甚麼、怎樣建立舒服的互動。財務是消費與價值取捨，關係是給予與接受；不是必然桃花。','對照你說重視的事與真正花時間、花錢的事。'],
 火星:['推進、競爭與界線','遇到阻力時如何採取行動。能量可用於完成任務，也可能變成急躁；要連落宮看力氣用在哪裏。','把要爭取的事與不能越過的界線分開，先做可撤回的一步。'],
 木星:['擴展、信念與指導','你如何尋找意義、學習及接受提攜。擴展不保證獲利，也可能承諾過多。','為一個擴展計劃補上所需能力、成本與驗證條件。'],
 土星:['限制、責任與時間','需要持續練習及面對現實條件的位置。工作是制度與長期累積，關係是承諾如何持續；不是單指壞運。','把長期責任拆成能持續完成的頻率，取消一項無法承擔的承諾。']
};
export const houses=[
 ['本人與進場方式','你如何面對新環境、表達立場及開始事情。','面試或初次見面時，你有沒有先說清楚自己能做甚麼？'],
 ['資源、收入與表達','已有資源、日常收入及言語如何影響安全感。','收入來源、固定開支與可動用儲備要分開記。'],
 ['溝通、練習與同輩','靠重複嘗試累積的技能、短途往來及同輩協作。','與其等待有把握，先做一份可以讓人回應的小成果。'],
 ['家庭、居住與內在根基','居住安排、照顧關係，以及安定下來的條件。','家務、居住成本、私人空間由誰承擔？'],
 ['創作、戀愛與養成','創意表達、戀愛互動及需要耐心養成的事。','好感和承諾分開看；作品先完成再談是否被欣賞。'],
 ['日常勞務、摩擦與維持','例行責任、服務、欠缺平衡及需要維持的習慣。','找出一項每天消耗時間的重複問題；不從本宮診斷疾病。'],
 ['伴侶、合作與契約','一對一關係、互相承諾及面對面的協商。','雙方對回覆頻率、付出及退出條件有沒有同一理解？'],
 ['共享資源、變動與不確定','共同承擔、隱藏條件及無法完全掌握的改變。','共同款項、責任與資料權限先核實，不以此宮斷生死。'],
 ['進修、信念與遠行','高等學習、師承、原則及接觸陌生環境。','選課或遠行先核對資格、目的與完成條件。'],
 ['事業、責任與公開角色','在外界承擔甚麼責任，成果如何被評價。','職稱、決策權、支援與績效標準是否對等？'],
 ['人脈、收穫與共同目標','團體連結、長期願望及投入後的收穫。','把認識的人分成能交流、能合作及真正有承諾的關係。'],
 ['退場、休息與支出','獨處、放下、遠方環境及不容易被看見的成本。','留出休息與退出空間，核對時間和金錢的隱性消耗。']
];
export const qimenDefs={
 開門:'開展、對外接觸與正式渠道。適合商議啟動及公開事項；先看同宮星神是否支持，不能見開門就保證成功。',休門:'休整、溝通與關係緩衝。可先傾清需要、減輕對抗；不等於所有事都應停止。',生門:'生長、資源與持續來源。先核對資源怎樣產生及代價，不是保證收入增加。',傷門:'競爭、損耗與直接行動。可用於處理難題，但重要互動要避免過度進逼；不作受傷診斷。',杜門:'遮蔽、保密與門檻。適合研究、保留資訊或補條件；先分清保護與拒絕溝通。',景門:'呈現、形象與被看見。宣傳、文件及說明值得細看；好看不代表有實質支援。',死門:'停滯、收尾與舊問題。先確認哪些安排已失效、應結束或重整；不是死亡預告。',驚門:'突發訊息、警覺與爭辯。先核實通知來源、字眼及期限，避免被情緒帶着走。',
 天蓬:'偏冒險、流動與機變。可找突破口，但必須核對隱藏成本。',天任:'偏承托、穩定與耐心落實。適合有步驟地承擔，避免只守不改。',天沖:'偏啟動、速度與直接突破。先確認準備及協調，避免越快越亂。',天輔:'偏學習、輔助與條理。適合請教、整理方案及分工，不只靠自己猜。',天英:'偏呈現、名聲與感受。把曝光與可交付成果分開核對。',天芮:'偏問題、修補與照顧需求。先找出系統或安排的薄弱點，不用星名診斷身體。',天柱:'偏阻隔、言語與規則拉扯。清楚界線及文件比反覆爭辯有用。',天心:'偏判斷、規劃與精細處理。適合拆解問題、找專業意見及核實條件。',天禽:'偏居中、整合與承托。重點是如何協調各方，不單獨代表有利。',
 值符:'八神中的主導及統攝象意；與九星值符的職能要分開。先看權責及實際主事者。',螣蛇:'疑慮、纏繞及虛實難辨。先核實資料，避免將想像當成對方意思。',太陰:'隱性支援、細節及低調處理。適合私下整理，不代表所有事情都應隱瞞。',六合:'協作、連結與談合。清楚談各方條件，合作不等於沒有利益差異。',白虎:'強硬、壓力與直接處置。需要程序及安全界線，不作事故預告。',玄武:'資訊不明、隱藏及流動。保留紀錄、核實身分，不據此指控欺騙。',九地:'低調、積累與穩守。適合逐步落實及檢查基礎，不宜只等機會。',九天:'抬升、遠景及積極推進。適合看較大範圍，但須有落地步驟。',
 坎:'坎一宮，北方、水象；象徵流動、險阻及需要深入核實的部分。',坤:'坤二宮，西南、土象；象徵承載、配合及基礎條件。',震:'震三宮，東方、木象；象徵啟動、反應及變動。',巽:'巽四宮，東南、木象；象徵滲透、溝通及逐步推進。',中:'中五宮，中央、土象；用作居中與寄宮，按本排法查看，沒有八門不代表漏算。',乾:'乾六宮，西北、金象；象徵規則、主導及承擔。',兌:'兌七宮，西方、金象；象徵表達、交換與缺口。',艮:'艮八宮，東北、土象；象徵停頓、界線與整理。',離:'離九宮，南方、火象；象徵看見、呈現及辨識。'
};
const stems={甲:['陽木','成長、方向與建立骨架'],乙:['陰木','彈性、連結與細緻調整'],丙:['陽火','公開、照亮與擴散'],丁:['陰火','專注、感受與持續點亮'],戊:['陽土','承托、穩定與整體框架'],己:['陰土','整理、培育與日常承載'],庚:['陽金','切割、規格與執行'],辛:['陰金','精煉、品質與細節'],壬:['陽水','流動、資訊與大範圍調度'],癸:['陰水','滲透、觀察與細密感受']};
const branches={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙戊庚',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'};
const godNotes={比肩:'同類而同陰陽，象徵自主、同伴及平等分工；資源共有時先講界線。',劫財:'同類而異陰陽，象徵競爭、動員及資源分配；不等於必然破財。',食神:'日主所生而同陰陽，象徵穩定輸出、享受及培育；把技能變成可持續成果。',傷官:'日主所生而異陰陽，象徵表達、突破及質疑；指出問題時一併提出方案。',偏財:'日主所剋而同陰陽，象徵機動資源及外部機會；先核對現金流而非追機會。',正財:'日主所剋而異陰陽，象徵可管理的資源及持續經營；不等於指定收入額。',七殺:'剋日主而同陰陽，象徵壓力、挑戰及決斷；需要支援與風險界線。',正官:'剋日主而異陰陽，象徵規範、責任及正式角色；先問責任是否配有授權。',偏印:'生日主而同陰陽，象徵獨特學習及非典型支援；避免只分析而不驗證。',正印:'生日主而異陰陽，象徵學習、照顧及制度支持；把支援轉成自己的能力。'};
const els=['木','火','土','金','水'];
export function tenGod(day,target){const ds=Object.keys(stems).indexOf(day),ts=Object.keys(stems).indexOf(target),d=Math.floor(ds/2),t=Math.floor(ts/2),same=ds%2===ts%2;return (t===d?['比肩','劫財']:(t-d+5)%5===1?['食神','傷官']:(t-d+5)%5===2?['偏財','正財']:(d-t+5)%5===2?['七殺','正官']:['偏印','正印'])[same?0:1];}
export function houseOf(lon,asc){return ((Math.floor(lon/30)-Math.floor(Number(asc)/30)+12)%12)+1;}
Object.assign(qimenDefs,{禽芮:'天禽寄天芮：本排法把中宮天禽寄入天芮系統顯示，需連同寄宮配置閱讀；不是漏了另一顆星。',勾陳:'勾陳象徵牽連、拖延及規則束縛；部分陰陽遁派別使用，應保留本局原名，不與白虎混作一個名稱。',朱雀:'朱雀象徵言語、文書及公開訊息；部分排法使用，應按原局名稱閱讀。'});
for(const [stem,[element,meaning]] of Object.entries(stems))qimenDefs[stem]=`${stem}屬${element}，傳統取象為${meaning}。奇門中天盤干與地盤干的組合反映主客及生剋條件；不是直接套八字日主性格，也不能單干定吉凶。`;
const norm=s=>String(s||'').replace(/宫/g,'宮').replace(/开/g,'開').replace(/门/g,'門').replace(/冲/g,'沖').replace(/阴/g,'陰').replace(/阳/g,'陽').replace(/辅/g,'輔').replace(/芮/g,'芮').replace(/惊/g,'驚').replace(/伤/g,'傷').replace(/兑/g,'兌').replace(/腾蛇/g,'螣蛇').replace(/勾陈/g,'勾陳');
export function chartExplorer(id,r,p,ui){
 const qimenText=value=>norm(value).split(/\s+/).filter(Boolean).map(x=>qimenDefs[x]||`尚未提供「${x}」獨立細斷，保留原符號，不用通用吉凶填補。`).join('\n\n');
 const {term,section,esc,topic,legacy,starDetail}=ui;
 const t=(label,text,key)=>{
  if(id==='ziwei'){
   const actual=(r.palaces||[]).flatMap(p=>(p.starDetails||[]).filter(s=>s.name===label).map(s=>`${p.name}宮：${s.name}；亮度${s.brightness||'此星未配置亮度'}；生年四化${s.mutagen||'無'}。`));
   if(actual.length)text='本盤實際資料：'+actual.join('\n')+'\n\n術語象意（不等於個人事件）：'+text;
  }
  return term(label,text,key||`${id}-explore-${label}`);
 };
 const block=(title,text)=>{
  let extra='';
  if(id==='bazi'&&title==='八字｜四柱與十神逐字查看'){
   const s=baziStructure(r.rows,tenGod);
   extra=`<p>${t('月令本氣','月支主要藏干，是觀察季節結構的起點。本氣十神不等於已完成格局判定。')}：${esc(s.month+'藏'+s.principal+'，相對日主為'+s.principalGod)}。</p><p>${t('通根','日主同五行出現在地支藏干。根的位置、氣別與刑沖制化要分開核對，不能只數根數判旺衰。')}：${esc(s.roots.map(x=>x.pillar+x.branch+'藏'+x.stem+'（'+x.role+'）').join('；')||'未見同五行藏干；不因此直接判從弱')}。</p><p>${t('透干','月支藏干出現在年、月或時干。此處不把日干自身計作透干；多個藏干可以同時透出，取格仍需核對制化。')}：${esc(s.exposed.map(x=>x.stem+'（'+x.god+'）'+(x.pillars.length?'透於'+x.pillars.join('、'):'未透')).join('；'))}。</p>`;
  }
  if(id==='bazi'&&title==='八字｜四柱與十神逐字查看'&&r.conventions)extra+=`<p>排盤口徑：${esc(Object.values(r.conventions).join('；'))}。</p><p>起運：${esc(r.startLuck||'未計算')}；${esc(r.direction||'未提供順逆選項')}。合、刑、沖、害只記錄字位關係，未據此判成化或事件。</p>`;
  if(id==='ziwei'&&title==='紫微｜本盤十二宮')extra+=`<p>身宮：${esc(r.body?.name||'未載入')}。生年四化：${esc((r.mutagens||[]).map(x=>x.star+'化'+x.mutagen+'在'+x.palace).join('；')||'此盤尚未提供，不自行補算')}。</p><p>排盤口徑：${esc(Object.entries(r.conventions||{}).map(([key,value])=>key==='timeIndex'?'時辰索引 '+value:key==='sourceChineseDate'?'四柱 '+value:value).join('；'))}。星名點開會列實際落宮、亮度及四化；不能把一般星性當成個人結論。</p>`;
  return section(title,`<p>${text}</p>${extra}`);
 };
 const note='以下係傳統象意及生活核對方式，唔係已發生事實；問事日期取香港即時時間，出生盤則只用你輸入嘅出生資料。';
 if(r.error)return legacy;
 if(id==='indian'){
  const planetText=x=>{const n=houseOf(x.lon,r.asc),d=planets[x.label];return `【${x.label}】${d[0]}。${d[1]}\n\n今次實際位置：${x.sign} ${x.degree}°，整宮制第${n}宮（${houses[n-1][0]}）。即係將「${d[0]}」放入「${houses[n-1][1]}」閱讀。\n\n現實核對：${houses[n-1][2]}\n下一步：${d[2]}\n\n未計相位、宮主星力度及分盤，唔用此單一位置斷吉凶。`;};
  const pcs=r.planets.map(x=>`<article class="palace-card"><h4>${t(x.label,planetText(x))}</h4><p>${esc(x.sign)} ${esc(x.degree)}° · 第${houseOf(x.lon,r.asc)}宮</p><p>${esc(planets[x.label][1])}</p></article>`).join('');
  const hs=houses.map(([title,meaning,check],i)=>{const actual=r.planets.filter(x=>houseOf(x.lon,r.asc)===i+1),text=`第${i+1}宮｜${title}\n\n宮位意思：${meaning}\n\n今次落入七曜：${actual.map(x=>x.label+' '+x.sign+' '+x.degree+'°').join('、')||'未有七曜落入。空宮唔代表此領域不存在，要另看宮主星。'}\n\n${actual.map(x=>x.label+'：'+planets[x.label][0]+'；'+planets[x.label][1]).join('\n\n')}\n\n貼地核對：${check}\n\n排法：以近似 Lahiri 恆星黃道及整宮制，由上升星座起第一宮，並非等宮制或象限制。宮位本身不提供事件日期。`;return `<article class="palace-card"><h4>${t('第'+(i+1)+'宮 · '+title,text,'india-house-'+i)}</h4><p>${esc(actual.map(x=>x.label).join('、')||'七曜空宮')}</p><p>${esc(check)}</p></article>`;}).join('');
  const active=r.active?`${r.active.lord}：${r.active.start.toISOString().slice(0,10)} 至 ${r.active.end.toISOString().slice(0,10)}`:'沒有覆蓋今日的周期，不回退第一段';
  return block('印度占星｜實際星盤',`${t('Lagna','上升係出生地東方地平線與黃道嘅交點。本盤以此星座作整宮制第一宮；出生時間改變，宮位亦可能改變。')}：${esc(r.ascSign)}，黃經${esc(r.asc)}°。${t('Nakshatra','月宿把黃道分為27份，每份13°20′。本盤由月亮黃經計月宿及餘額，再安排 Vimshottari 主周期。')}：${esc(r.nak)}。`)+section('七曜｜逐粒星睇位置與詳解',`<div class="palace-grid">${pcs}</div>`)+section('十二 Bhava｜逐宮打開',`<p>明示採用整宮制。點宮名會打開該宮實際星體、生活意思及核對問題。</p><div class="palace-grid">${hs}</div>`)+block('目前周期',`${t('Dasha','Vimshottari 按月亮月宿主星及出生餘額排出120年循環。主周期不是指定事件，還需分期與行運配合。本機只計主周期。')} ${esc(active)}。未計 Transit，沒有指定應期。`)+block('如何回到你問嘅事',`你選擇「${esc(topic)}」。先打開相關宮位：工作第10宮、財務第2／11宮、關係第7宮、家庭第4宮、學習第5／9宮。再點該宮星體，將你嘅實況同象意分開核對。${note}`);
 }
 if(id==='qimen'){
  const c=r.chart,raw=c.raw||{},order=['4','9','2','3','5','7','8','1','6'],palaceNames={'1':'坎','2':'坤','3':'震','4':'巽','5':'中','6':'乾','7':'兌','8':'艮','9':'離'};
  const rows=order.map((g,i)=>{const fields=[['地盤',raw.diPan?.[g]],['天盤',raw.tianPan?.[g]],['九星',raw.jiuXing?.[g]],['八門',raw.baMen?.[g]],['八神',raw.baShen?.[g]]];const key=palaceNames[g]||norm(g).replace(/[一二三四五六七八九宮]/g,''),location=qimenDefs[key]||'中央或寄宮位置，按本局所列資料閱讀。';const full=`${g}宮\n\n位置意思：${location}\n\n本局實際資料：${fields.map(([k,v])=>k+' '+(v||'本排法未配置')).join('；')}\n\n${fields.filter(([,v])=>v).map(([k,v])=>k+'：'+(qimenText(v))).join('\n\n')}\n\n讀法：先選與問題相關的用神，再看同宮門星神、天地主客干及宮間生剋；本版未自動選用神，不能憑一宮宣判事情結果。\n\n現實核對：問題涉及的人、可用資源、阻力及你可以調整的一步各是甚麼？`;
   return `<article class="palace-card"><h4>${t(key+' '+g+'宮',full,'qimen-palace-'+i)}</h4>${fields.map(([k,v])=>`<p>${esc(k)}：${v?t(norm(v),qimenText(v),'qimen-'+i+'-'+k):'本排法未配置'}</p>`).join('')}</article>`;}).join('');
  return block('奇門遁甲｜香港即時排局',`香港陽曆 ${esc(r.solarDate)} ${esc(r.solarTime)}；${esc(c.info?.jieqi)} · ${esc(c.info?.ju)}。值符 ${esc(c.info?.fu)}；值使 ${esc(c.info?.shi)}。`)+section('九宮｜逐格查看門、星、神',`<div class="palace-grid">${rows}</div>`)+block('點樣用喺現實問題',`你問「${esc(topic)}」。本版可核對排局與符號，未實作完整用神、格局及應期判斷，唔會用固定七日或二十一日扮計到日期。${note}`);
 }
 if(id==='bazi'){
  const rows=r.rows.map(([title,gz])=>{const gan=gz[0],zhi=gz[1],god=tenGod(r.dayGan,gan);return `<article class="palace-card"><h4>${esc(title)} ${t(gz,`${title}：天干${gan}（${stems[gan]?.join('，')}），地支${zhi}，藏干${branches[zhi]}。天干表示表層分類，藏干補充地支內部組成；不是某一字決定一生。`)}</h4><p>天干 ${t(gan,`${gan}屬${stems[gan]?.join('，')}。此為傳統象徵，不是單字性格判斷。`)}／地支 ${t(zhi,`${zhi}藏${branches[zhi]}。本盤${title}地支，要配合月令與其他支的刑沖合害；藏干不等於已經發生的事件。`)}</p><p>${title==='日柱'?t('日主','日柱天干代表八字關係計算的中心，不是全盤旺衰結論。'):t(god,godNotes[god])}</p><p>藏干：${[...(branches[zhi]||'')].map(x=>t(x+' · '+tenGod(r.dayGan,x),`${x}：${stems[x].join('，')}。相對日主${r.dayGan}為${tenGod(r.dayGan,x)}：${godNotes[tenGod(r.dayGan,x)]}`)).join(' ')}</p></article>`;}).join('');
  return block('八字｜四柱與十神逐字查看',`${esc(r.evidence)}。日主 ${esc(r.dayGan)}${esc(r.dayElement)}。`)+section('四柱｜點干支、藏干與十神',`<div class="palace-grid">${rows}</div>`)+block('五行與旺衰限制',`權重：${esc(Object.entries(r.counts).map(([k,v])=>k+v).join('、'))}。本機權重只是出現量提示，不能代替月令得令、通根、透干、制化及格局判定；不把「最多」直接當喜用神。`)+block('本盤地支互動',`${esc(r.relations.join('、')||'所列組合未見')}。合不保證成化，沖不保證分離；先指出涉及哪兩柱，再用生活變動核對。`)+block('計出嘅大運',`${esc(r.luck)}。起運採套件排法，未做完整用神及流月應期推斷，不編造近期日期。`)+block('貼地核對',`你問「${esc(topic)}」：資源可看印、同伴可看比劫、輸出可看食傷、財務可看財、規則可看官殺。點本盤實際十神讀各自意思；呢啲係關係分類，唔係事實結論。${note}`);
 }
 if(id==='ziwei'){
  const palaceMeaning={命宮:'本人面對事情的方式與定位',兄弟:'同輩、手足及平行協作',夫妻:'一對一關係與承諾',子女:'子女互動、培育與創作',財帛:'資源取得、運用與承擔',疾厄:'傳統身心勞耗象意，不作醫療診斷',遷移:'外出、外部環境與對外互動',僕役:'朋友、團隊與合作網絡',交友:'朋友、團隊與合作網絡',官祿:'工作、職責與對外角色',田宅:'居住、家庭基礎與資源維持',福德:'內在感受、休息與精神需要',父母:'長輩、制度及支持關係'};
  palaceMeaning.命=palaceMeaning.命宮;
  const ps=r.palaces||[],canonical=x=>norm(x).replace(/宮$/,'');
  const palaceCards=ps.map((palace,i)=>{const name=canonical(palace.name),stars=palace.stars||[],meaning=palaceMeaning[name]||'本盤所列生活領域';const detail=`${name}宮：${meaning}。\n\n本盤星曜：${stars.join('、')||'空宮；不等於沒有事情，要參照對宮及會照'}。\n\n${stars.map(s=>s+'：'+(starDetail?.(s)||'尚未載入此星獨立資料，不以通用解釋填補。')).join('\n\n')}\n\n盤面作用：宮位定領域，星曜描述傳統象意；需再核對對宮、三合與四化。\n\n實際核對：你問${topic}，先列出與「${meaning}」相關的實際人物、安排及待確認條件。\n\n時間：本命配置不等於事件日期；未排大限流年流月時，不推指定日期。`;return `<article class="palace-card"><h4>${t(name+'宮',detail,'ziwei-palace-'+i)}</h4><p>${esc(meaning)}</p><div>${stars.map((s,j)=>t(s,starDetail?.(s)||'尚未載入此星獨立資料，不以通用解釋填補。','ziwei-star-'+i+'-'+j)).join(' ')||'空宮'}</div></article>`;}).join('');
  const axes=['命宮','財帛','官祿','遷移'].map(name=>{const palace=ps.find(x=>canonical(x.name)===canonical(name));return `${esc(name)}：${esc(palace?.stars?.join('、')||'空宮，需借對宮及會照')}`;}).join('<br>');
  return block('紫微｜本盤十二宮','以下只列實際排盤資料。每宮與每粒星可獨立打開；本命配置不是已發生事實。')+section('十二宮｜逐宮與逐星詳解',`<div class="palace-grid">${palaceCards}</div>`)+block(t('三方四正','以命宮為本宮，財帛與官祿為三合，遷移為對宮。夫妻宮不是命宮三方四正；感情問題須另外參照夫妻與福德。'),axes)+block('運限與解讀範圍','本版此報告未排完整大限、流年及流月，不用本命十二宮編造應期，也不把四化概念當成已計算的四化飛宮。');
 }
 if(id==='cross'){
  const methods=[['八字','bazi'],['紫微','ziwei'],['印度占星','indian'],['梅花','meihua'],['掐指一算','liuren'],['易經','iching'],['奇門遁甲','qimen']];return block('綜合解讀｜七門分開核對','不是將不同術數拼成同一個答案。出生盤與當刻問事盤採不同時間，不能互相充當證據。')+methods.map(([name,key])=>section(name,chartExplorer(key,r[key]||{error:'未完成'},p,{...ui,legacy:'<p>本層未完成，沒有推論。</p>'}))).join('')+block('一致與分歧','目前未實作可核驗的跨術數一致性推論，以上分別展示各自依據。不要把相似文字當成兩個模型獨立證實同一事件。');
 }
 if(id==='meihua'||id==='iching'){
  const tri={1:['乾','金','主導、規則與健行'],2:['兌','金','表達、交流與取悅'],3:['離','火','看見、依附與辨明'],4:['震','木','啟動、驚動與反應'],5:['巽','木','滲透、溝通與漸進'],6:['坎','水','流動、險阻與核實'],7:['艮','土','停頓、界線與整理'],8:['坤','土','承托、配合與基礎']};
  const upper=tri[r.upper],lower=tri[r.lower],body=r.moving<=3?upper:lower,use=r.moving<=3?lower:upper;
  const list=[['本卦',r.main,r.mainText],['互卦',r.mutual,r.mutualText],['變卦',r.changed,r.changedText]];
  return block((id==='meihua'?'梅花易數':'易經')+'｜今次起卦',`${esc(r.basis)}。${id==='iching'?'本模式以瀏覽器安全隨機數模擬三枚銅錢，每爻擲一次共六爻；本次爻值及動爻已保存。不是實物投擲，也不是文字加總。':''}`)+list.map(([kind,name,text])=>block(t(kind+' · '+name,`${kind}：${name}\n\n卦辭：${text?.judgement||'未載入'}\n\n卦象說明：${text?.explain||'未載入'}\n\n讀法：${kind==='本卦'?'用作當前局面的象徵結構，先核對問題與所處階段。':kind==='互卦'?'由中間爻位重組，用作內部過程的參考，並非另一件必然事件。':'動爻陰陽翻轉後所得，用作變動方向參考，不是保證終局。'}\n\n實際核對：將解釋與你已知的事實分開，哪一項條件真有改變、哪一項仍只是猜測？`),`${esc(text?.judgement||'未載入')}<br>${esc(text?.explain||'')}`)).join('')+block('上下卦、體用與動爻',`上卦 ${t(upper[0],upper[0]+'屬'+upper[1]+'，取象為'+upper[2])}，下卦 ${t(lower[0],lower[0]+'屬'+lower[1]+'，取象為'+lower[2])}。${t(r.moving==='無'?'本卦無動爻':'動爻第'+r.moving+'爻',`六爻由下往上數。${r.moving==='無'?'本次六爻不變，變卦與本卦相同。':'本次翻轉第'+r.moving+'爻；有多個動爻時全部翻轉。'} 動爻位置不是事件發生的日期。`)}。${id==='meihua'?`按單動爻體用法，不動的一卦為體 ${body[0]}（${body[1]}），動的一卦為用 ${use[0]}（${use[1]}）。體用生剋尚須配季節旺衰，不以一個五行關係宣判成敗。`:'此處不混用不同多動爻解法。'}`)+block('落到你問嘅事',`你關心「${esc(topic)}」。先點本卦看局面，再點互卦看過程、變卦看轉向；寫出一項實況符合、一項不符合，避免只讀自己想相信的部分。沒有計到指定應期，不以固定幾日代替計算。`);
 }
 if(id==='liuren'){
  const defs={大安:['穩定、守常','先完成已有承諾，核對是否真有必要改動。'],留連:['拖延、反覆','列出欠缺的資料、負責補充的人及實際追問期限。'],速喜:['訊息、短促進展','有回覆時先確認內容與條件，不把快當成已承諾。'],赤口:['口舌、理解差異','將事實與猜測分開，重要回覆先核實字眼。'],小吉:['小助力、可行一步','提出具體而細小的協助要求，觀察對方是否做到。'],空亡:['未落實、資訊空缺','先補資料，未確認前不要按期待承擔成本。']};const actual=defs[r.god];
  return block('掐指一算｜'+r.god,`香港陽曆 ${esc(r.solarDate)} ${esc(r.solarTime)}；農曆${r.month}月${r.day}日，時辰序數${r.hour}。`)+block('逐步計算',`${r.positions.map((v,i)=>t(['月上落點','日上落點','最終落宮'][i]+' · '+r.names[v],`${['從大安起正月，包含起點數至農曆月份','由月落點起初一，包含起點數至農曆日子','由日落點起子時，包含起點數至當刻時辰'][i]}，得到${r.names[v]}。\n\n只有最後的${r.god}才是本次課象；中途落點不是三個獨立結果。`)).join(' → ')}。`)+block(t(r.god,`${r.god}：${actual[0]}。\n\n白話：${actual[1]}\n\n你問${topic}：先看當前訊息、參與者及未完成的條件；這個短課不能判某個人的內心。\n\n時限：六神本身不能換成可靠的具體日期。請用現實回覆期限作核對，不將七日或二十一日稱作計算應期。`),`${esc(actual[0])}。${esc(actual[1])}`)+block('問題同結果分開',`今次只讀「${esc(r.god)}」，唔會列晒六個結果叫你自己揀。改問另一件事要重新確認問題。課象屬傳統象徵，不保證事件結局。`);
 }
 // Preserve calculated ziwei content; remove fixed psychological assertions and fabricated windows.
 let html=legacy.replace(/<section class="reading-section"[^>]*>[\s\S]*?<\/section>/g,part=>/可能時間窗口|工作／財運／感情／家庭等影響/.test(part)?'':part);
 html=html.replace(/你表面上[^<]+?(?=<|$)/g,'以下按今次實際盤面逐項閱讀，不假設你有未講出的心理。');
 if(id==='ziwei'){
  html=html.replace(/<section class="reading-section"[^>]*>[\s\S]*?<\/section>/g,part=>/三方四正｜交叉作用/.test(part)?'':part);
  const names=['命宮','財帛','官祿','遷移'];
  html+=block('命宮三方四正｜本盤會照',names.map(name=>{const palace=r.palaces?.find(x=>norm(x.name).replace(/宮$/,'')===name.replace(/宮$/,''));return `${t(name,`${name}係命宮三方四正的一部分：命宮為本宮，財帛與官祿為三合，遷移為對宮。夫妻宮不是命宮三方四正，感情問題須另行參看。`)}：${esc(palace?.stars?.join('、')||'空宮；須參看對宮及會照，不能視為沒有影響')}`;}).join('<br>'));
 }
 return html+block('解讀範圍與時間','本命盤只表達本命配置；本卦、動爻及落宮只表達本次起課。此處沒有推算出指定事件日期，不用固定日數包裝成應期。');
}
