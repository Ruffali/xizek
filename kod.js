'use strict';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const AZN=1.8065,LIMIT=510,KG=8.35,am=e=>Math.round(e*AZN),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ez=(x,n=1)=>(+x).toFixed(n).replace('.',',').replace(/,0+$/,'');
const F='https://freeglisse.com/',FE=F+'en/',SK='https://skizaak.nl/',SI=SK+'media/catalog/product/P/C/',SP='https://www.sellpy.de/item/',PI='https://prod.images.sellpy.net/filters:quality(90)/fit-in/768x4096/';

/* ---------- mallar: n ad, z ölçü, d izah, e avro, u səhifə, i foto, kg kargo çəkisi, y təzə ---------- */
const P={
volkl:{n:'Völkl Deacon 7.2',z:'172 sm',d:'2022, dərəcə A, ortası 72 mm. Səhvi bağışlayır, metal layı yoxdur',e:149,u:FE+'adult-recreational-used-ski/19384-534192-ski-volkl-deacon-72-bindings.html',i:F+'77950-thickbox_default/ski-volkl-deacon-72-bindings.jpg',kg:8.25},
elan22:{n:'Elan Primetime 22',z:'172 sm',d:'2024, dərəcə B, ortası 73 mm. Orta səviyyə üçündür, üstündə cızıqlar olacaq',e:149,u:FE+'adult-recreational-used-ski/22547-830669-ski-elan-prime-time-22-bindings.html',i:F+'109308-thickbox_default/ski-elan-prime-time-22-bindings.jpg',kg:8.25},
atomic:{n:'Atomic Redster Q Ti',z:'169 sm',d:'2026 modeli, ortası 76,5 mm. Metal layı 91 kiloda da sakit saxlayır',e:399,u:SK+'atomic-redster-q-ti-m10-gw.html',i:SI+'PC-1781707931-1079-CONF_0_6.jpg',kg:8.25},
forza:{n:'Rossignol Forza 40°',z:'171 sm',d:'2026 modeli, ortası 75 mm, karbonlu. Paralel dönüşdən kantla dönüşə keçənə',e:299,u:SK+'rossignol-forza-40-v-ca-carbon-look-spx-12-gw.html',i:SI+'PC-1781010755-8201-CONF_0_8.jpg',kg:8.25},
nova:{n:'Rossignol Nova 6',z:'156 sm',d:'dərəcə A, qadın modeli. Orta səviyyə üçün, dönüşə asan girir',e:189,u:FE+'used-woman-ski-leisure/22642-796579-ski-rossignol-nova-6-bindings.html',i:F+'106384-thickbox_default/ski-rossignol-nova-6-bindings.jpg',kg:8},
elan4:{n:'Elan Primetime N°4',z:'158 sm',d:'dərəcə B, ortası 74 mm, qadın modeli. Qısa dönüşü sevir',e:179,u:FE+'used-woman-ski-leisure/22513-829761-ski-elan-prime-time-n4-bindings.html',i:F+'108435-thickbox_default/ski-elan-prime-time-n4-bindings.jpg',kg:8},
quartz:{n:'Kästle Quartz 72',z:'156 sm',d:'2026 modeli, ortası 72 mm, yüngüldür. Titanal layı bərk qarda sabit saxlayır',e:299,u:SK+'kastle-quartz-72-dames-ski-162cm.html',i:SI+'PC-1782895598-2998-CONF_0_8.jpg',kg:8},
belle:{n:'Nordica Belle 72',z:'156 sm',d:'dərəcə A, ortası 72 mm. Daha idmançı xarakterli, təcrübəli sürənə',e:199,u:FE+'used-ski-for-women-performance/22748-819568-ski-nordica-belle-72-bindings.html',i:F+'107163-thickbox_default/ski-nordica-belle-72-bindings.jpg',kg:8},
veloce:{n:'Dalbello Veloce',z:'27,5',d:'dərəcə A, qəlib eni 100 mm, 4 toqqa',e:59,u:FE+'used-ski-boot-adult-leisure/21543-694227-ski-boots-dalbello-veloce-ltd.html',i:F+'90604-thickbox_default/ski-boots-dalbello-veloce-ltd.jpg',kg:5.8},
speed110:{n:'Nordica Speedmachine 110',z:'28',d:'dərəcə A, sərtlik 110. Çəkisi 85-dən yuxarı olanda yaxşı saxlayır',e:65,u:FE+'used-ski-boot-adult-performance/21628-659415-used-nordica-speedmachine-110-r-ski-boot.html',i:F+'90382-thickbox_default/used-nordica-speedmachine-110-r-ski-boot.jpg',kg:5.8},
lange:{n:'Lange RX Pro',z:'',d:'dərəcə A, sərtlik 100, qəlib eni 100 mm',e:69,u:FE+'used-ski-boot-adult-performance/21616-831765-ski-boots-lange-rx-rtl-pro.html',i:F+'90734-thickbox_default/ski-boots-lange-rx-rtl-pro.jpg',kg:5.8},
sport90:{n:'Nordica Sportmachine 90',z:'',d:'dərəcə B, 2019, enli və yumşaq. Baldırı iri olana rahatdır',e:49,u:FE+'used-ski-boot-adult-performance/13903-499786-used-nordica-sportmachine-90-r-ski-boot.html',i:F+'35234-thickbox_default/used-nordica-sportmachine-90-r-ski-boot.jpg',kg:5.8},
mach:{n:'Tecnica Mach Sport W',z:'22,5',d:'2023, dərəcə A, qəlib eni 100 mm, orta sərtlik',e:59,u:FE+'used-ski-boot-for-women-performance/21623-701527-ski-boots-tecnica-mach-sport-mv-rt-w.html',i:F+'90759-thickbox_default/ski-boots-tecnica-mach-sport-mv-rt-w.jpg',kg:5.2},
speed95:{n:'Nordica Speedmachine 95 W',z:'',d:'dərəcə A, sərtlik 95, isti içlik. 58 kq üçün bir az sərtdir',e:59,u:FE+'used-ski-boot-for-women-performance/21549-694696-ski-boots-nordica-speedmachine-95r-w.html',i:F+'90587-thickbox_default/ski-boots-nordica-speedmachine-95r-w.jpg',kg:5.2},
speed85:{n:'Nordica Speedmachine 85 W',z:'',d:'dərəcə A, sərtlik 85',e:55,u:FE+'used-ski-boot-for-women-performance/22817-799621-ski-boots-nordica-speedmachine-85-w-sr.html',i:F+'114131-thickbox_default/ski-boots-nordica-speedmachine-85-w-sr.jpg',kg:5.2},
jSalomon:{n:'Salomon gödəkçə',z:'L',d:'isti, su keçirmir (20 000 mm). Kapüşonda və manjetdə azca ləkə var',e:118,u:SP+'0jJBJTAHCZ',i:PI+'photoRobot-standard-7-k-8/Ghiv9AP7fu-2b1a-0.jpg',kg:1.4},
jSweet:{n:'Sweet Protection Gore-Tex',z:'L',d:'astarsızdır, altından isti qat geyinilir. Azca ləkəsi var',e:99,u:SP+'qDBUUJCHwf',i:PI+'photoRobot-standard-2-l-5/qDBUUJCHwf-58a6-0.jpg',kg:1},
pH2O:{n:'H2O Gore-Tex şalvar',z:'L, bel 94 sm',d:'qara, astarlı, çiyin bağlı. Balağında uzununa zəncirbənd var',e:77,u:SP+'iC7AtkmIUR',i:PI+'photoRobot-hanging-15-k-3/XmAERmMnY6-a882-0.jpg',kg:1},
pColumbia:{n:'Columbia şalvar',z:'L, bel 92 sm',d:'boz, astarlı, balağı enlidir. Vəziyyəti çox yaxşı',e:49.5,u:SP+'s9tU9SEY7v',i:PI+'photoRobot-hanging-10-k-8/s9tU9SEY7v-f9ae-0.jpg',kg:1},
jPeak:{n:'Peak Performance gödəkçə',z:'S',d:'isti, narıncı. Manjetdə azca ləkə var',e:107.5,u:SP+'BvTzR4oBo0',i:PI+'photoRobot-standard-7-l-3/BvTzR4oBo0-9110-0.jpg',kg:1.2},
jHHblue:{n:'Helly Hansen gödəkçə',z:'S',d:'isti, su keçirmir, mavi detallı. Vəziyyəti çox yaxşı',e:138,u:SP+'gOcrWXBq9K',i:PI+'photoRobot-standard-2-k-13/gOcrWXBq9K-2d06-0.jpg',kg:1.2},
jHHbw:{n:'Helly Hansen gödəkçə',z:'S',d:'qara-ağ, su keçirmir. Cibində azca ləkə var',e:95,u:SP+'6IAWb2CkDG',i:PI+'photoRobot-standard-7-k-2/6IAWb2CkDG-aa06-0.jpg',kg:1.2},
pHag:{n:'Haglöfs şalvar',z:'S, bel 72 sm',d:'astarsız, içində qar manjeti var. Vəziyyəti çox yaxşı',e:110,u:SP+'HGQ53DnmO8',i:PI+'photoRobot-hanging-8-k-6/25CN1WqYUf-2100-0.jpg',kg:.8},
pSal:{n:'Salomon şalvar',z:'S, bel 72 sm',d:'tünd boz, balağı enlənir. Satıcı 1–2 dəfə geyinib',e:57.5,u:SP+'axlPCVaS0e',i:PI+'photoRobot-hanging-16-l-6/axlPCVaS0e-8c9a-0.jpg',kg:.8},
pole:{n:'Çubuq',y:1,d:'2-ci əl uyğun ölçü qalmayıb',e:16,u:FE+'new-alpine-ski-pole/10038-67186-new-alpine-ski-poles-all-brands-a-pair.html',i:F+'57888-thickbox_default/new-alpine-ski-poles-all-brands-a-pair.jpg',kg:0}
};
Object.assign(P,{
jColmar:{n:'Colmar gödəkçə',z:'L',d:'qırmızı, isti, su keçirmir. Üstündə azca ləkə var',e:129,u:SP+'VfWImsqJjJ',i:PI+'photoRobot-standard-2-k-7/VfWImsqJjJ-d849-0.jpg',kg:1.4},
pPeak:{n:'Peak Performance şalvar',z:'L, bel 94 sm',d:'tünd göy, çiyin bağlı, geyinilmə izi yoxdur. Su keçirməzliyi yazılmayıb',e:109,u:SP+'lckTcNeaAB',i:PI+'photoRobot-hanging-8-k-10/JkwPExNvHQ-524a-0.jpg',kg:1},
jBurton:{n:'Burton Dryride gödəkçə',z:'L',d:'mavi, narıncı zəncirbəndli, isti. Geyinilmə izi yoxdur',e:99.5,u:SP+'UsHY54mmo9',i:PI+'photoRobot-standard-1-l-3/UsHY54mmo9-c3e9-0.jpg',kg:1.4},
jColumbia:{n:'Columbia Titanium gödəkçə',z:'S',d:'ağ, göy qollu, isti. Geyinilmə izi yoxdur, su keçirməzliyi yazılmayıb',e:102,u:SP+'HUQo5dqLmE',i:PI+'photoRobot-standard-1-k-16/HUQo5dqLmE-389c-0.jpg',kg:1.2},
pHH:{n:'Helly Hansen şalvar',z:'S, bel 72 sm',d:'ağ, isti, balağı enlidir. Balağında azca ləkə var',e:73,u:SP+'bAoOyIUthH',i:PI+'photoRobot-hanging-8-k-4/bAoOyIUthH-88be-0.jpg',kg:.9},
helmet:{n:'Crivit dəbilqə',y:1,d:'zərbə almış köhnə dəbilqə qorumur, ona görə təzə',e:39.99,u:'https://www.lidl.de/p/crivit-ski-und-snowboardhelm/p100412142',i:'https://www.lidl.de/assets/gcp5eb42b6a72e445f6800b7ea8e5a853d9.png',kg:.8},
goggle:{n:'Crivit eynək',y:1,d:'günəşdə tündləşir, dumanda açılır (S1–S3)',e:29.99,u:'https://www.lidl.de/p/crivit-premium-photochromic-ski-und-snowboardbrille/p100412313',i:'https://www.lidl.de/assets/gcp9c150cd0746e46b8929f20c443c95976.png',kg:.3},
gM:{n:'Crivit əlcək',z:'9–9,5',y:1,d:'su keçirmir, əlinizi ölçün',e:9.99,u:'https://www.lidl.de/p/crivit-premium-skihandschuhe/p100413102',i:'https://www.lidl.de/assets/gcp09ecd759fa52492d8078d98bde347f7c.png',kg:.2},
gW:{n:'Reusch Gore-Tex əlcək',z:'7,5',d:'qara, geyinilmə izi yoxdur. Kiçik əl üçün iri ola bilər',e:27,u:SP+'HpGoY9kCDO',i:PI+'photoRobot-fixed-11-k-11/KBk5C5JFXI-101f-0-timed-sequence.jpg',kg:.2}});
const it=(k,z,i)=>({...P[k],k,...(z?{z}:{}),...(i?{i}:{})});
const ex=k=>k=='m'?[it('helmet','L/XL, 58–61 sm'),it('goggle'),it('gM'),it('pole','120 sm')]:[it('helmet','M/L, 54–58 sm','https://www.lidl.de/assets/gcp6de6da2569994ba6b4e047110c1db3b8.png'),it('goggle','','https://www.lidl.de/assets/gcp20b64354994c4169a68b220a1dbd3fa0.png'),it('gW'),it('pole','115 sm')];
const LOOKS=[
{t:'Qırmızı və ağ',s:'pulunuza görə ən yaxşısı',c:['#d3161c','#a9d6d6','#f4f1ea'],x:'Oğlanın gödəkçəsi Völkl xizəyinin qırmızı yazısı ilə tutur, qızın ağ dəsti isə ağ-qızılı Rossignol ilə. Qırmızı dumanda uzaqdan seçilir. Hər iki xizək A dərəcəlidir. Ağ şalvar tez ləkələnir, bunu bilin.',m:['volkl','veloce','jColmar','pPeak'],w:['nova','mach','jColumbia','pHH']},
{t:'Mavi və narıncı',s:'ən təzə xizəklər',c:['#0f7fb4','#ff7418','#14161a'],x:'Burton gödəkçənin narıncı zəncirbəndi həm Atomic xizəyinin narıncısı, həm də qızın gödəkçəsi ilə tutur. Bir-birinizi yamacda dərhal tapırsınız. Xizəklərin hər ikisi 2026 modelidir, ona görə dəst bahadır.',m:['atomic','veloce','jBurton','pH2O'],w:['quartz','mach','jPeak','pHag']},
{t:'Meşə yaşılı',s:'sakit rənglər',c:['#6b7658','#86b3a3','#1a2236'],x:'İki Elan xizəyi bir seriyadandır: onunku tünd, qızınkı açıq yaşıl. Ləkə az görünür, amma dumanda bu rənglər pis seçilir. Xizəklər B dərəcəlidir, üstündə cızıqlar olacaq.',m:['elan22','veloce','jSweet','pH2O'],w:['elan4','mach','jHHblue','pSal']}].map(l=>({...l,m:[...l.m.map(k=>it(k)),...ex('m')],w:[...l.w.map(k=>it(k)),...ex('w')]}));
const im=k=>`<span class="im"><img src="${k.i}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`;
const row=k=>`<a class="it" href="${k.u}" target="_blank" rel="noopener noreferrer">${im(k)}<span><b>${k.n}${k.z?`, <span class="sz">${k.z.replace(/ (?=sm|bel)/g,"\u00a0")}</span>`:''}</b><p>${k.y?'<span class="tag">Təzə.</span> ':''}${k.d}</p></span><span class="pr">${am(k.e)} ₼<small>${ez(k.e)} €</small></span></a>`;
const sum=a=>a.reduce((s,k)=>s+k.e,0),NM={m:'Oğlan',w:'Qız'};

/* ---------- kombinasiyalar ---------- */
const MIX={'01':'Qırmızı ilə narıncı yan-yana bir az çəkişir. İkisi də dumanda yaxşı seçilir, amma gözə ən yorucu cütlük budur.','02':'Qırmızı önə çıxır, qızın tünd göy gödəkçəsi onu sakitləşdirir. Dumanda qız zəif seçilir.','10':'Ən təmiz uyğunluq: mavi, ağ və göy bir rəng ailəsindəndir. Oğlanın mavisi qarda uzaqdan görünür.','12':'İkisi də soyuq rənglərdədir, qızın gödəkçəsindəki mavi detal Burton ilə tutur. Dumanda qız zəif seçilir.','20':'Zeytuni ağın yanında yaxşı görünür, sakit və səliqəlidir. Amma dumanda hər ikiniz zəif seçilirsiniz.','21':'Zeytuni ilə narıncı klassik dağ rəngləridir, bir-birini açır. Dumanda qız çox yaxşı seçilir, oğlan zəif.'};
const MC=['qırmızıda','mavidə','yaşılda'],WC=['ağda','narıncıda','göydə'];
let mi=0,wi=0,sn=0;
const pic=(m,w)=>`<picture><source media="(max-aspect-ratio:1/1)" srcset="sekil/g${m+1}${w+1}p.jpg"><img class="sc" src="sekil/g${m+1}${w+1}.jpg" alt="Oğlan ${MC[m]}, qız ${WC[w]}, xizəkləri ilə yamacda"></picture>`;
function stage(){const box=$('scs'),id=++sn,d=document.createElement('div');d.innerHTML=pic(mi,wi);const p=d.firstChild,i=p.querySelector('img');box.append(p);const go=()=>{if(id!=sn){p.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add('on')));setTimeout(()=>{if(id==sn)[...box.children].forEach(c=>c!=p&&c.remove())},1000)};i.complete?go():i.onload=go}
const both=(m,w)=>am(sum(LOOKS[m].m)+sum(LOOKS[w].w));
$('lk').innerHTML=LOOKS.map((l,i)=>`<button data-i="${i}"><i>${l.c.map(c=>`<b style="background:${c}"></b>`).join('')}</i><span>${l.t}</span><small><u>${l.s}, </u>${both(i,i)} ₼</small></button>`).join('');
$('mx').innerHTML=[['m','Oğlan',['#d3161c','#0f7fb4','#6b7658'],MC],['w','Qız',['#eceae4','#ff7418','#1a2236'],WC]].map(([k,n,c,t])=>`<div role="group" aria-label="${n}"><span>${n}</span>${c.map((x,i)=>`<button data-k="${k}" data-i="${i}" aria-label="${n} ${t[i]}" style="--c:${x}"></button>`).join('')}</div>`).join('');
function look(m,w){mi=m;wi=w;stage();const s=m==w,A=LOOKS[m].m,B=LOOKS[w].w;
 document.querySelectorAll('#lk button').forEach((e,n)=>e.setAttribute('aria-pressed',s&&n==m));document.querySelectorAll('#mx button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.i==(e.dataset.k=='m'?m:w)));
 $('lt').textContent=s?LOOKS[m].t:`Oğlan ${MC[m]}, qız ${WC[w]}`;$('lnote').textContent=s?LOOKS[m].x:MIX[''+m+w];
 $('items').innerHTML=[['m',A],['w',B]].map(([k,a])=>`<div><div class="who"><h3>${NM[k]}</h3><span class="num">${am(sum(a))} ₼</span></div>${a.map(row).join('')}</div>`).join('');cost()}
$('lk').onclick=e=>{const b=e.target.closest('button');if(b)look(+b.dataset.i,+b.dataset.i)};
$('mx').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.k=='m'?look(+b.dataset.i,wi):look(mi,+b.dataset.i)};

/* ---------- ölçülər ---------- */
const SZ={m:['Oğlan','174 sm, 80–91 kq, 43,5',[['Xizək','168–172 sm','boydan 2–6 sm qısa. Çəkiyə görə aralığın yuxarısını seçdim'],['Ayaqqabı','27,5 və ya 28','ayağı ölçməmiş seçməyin, sərtlik 90–110'],['Çubuq','120 sm','boy × 0,7 = 122, iki ölçü arasında qısası'],['Gödəkçə','L','sinə 106–112 sm. Sinəniz 110-dan çoxdursa, XL'],['Şalvar','L, bel 92–96 sm','çiyin bağı ilə: 80 kiloda düşmür, 91-də sıxmır. İç tikiş 79–84 sm'],['Dəbilqə','başın çevrəsi','qaşın 2 sm üstündən ölçün']]],
w:['Qız','167 sm, 58 kq, 36',[['Xizək','156–158 sm','boydan 9–11 sm qısa, yüngül çəkidə dönmək asan olur'],['Ayaqqabı','22,5 və ya 23','ayağı ölçməmiş seçməyin, sərtlik 75–90'],['Çubuq','115 sm','boy × 0,7 = 117, iki ölçü arasında qısası'],['Gödəkçə','S','sinə 86–91 sm. Helly Hansen 167 sm boya M yazır, sinəni ölçün'],['Şalvar','S, bel 70–74 sm','iç tikiş 77–81 sm'],['Dəbilqə','başın çevrəsi','qaşın 2 sm üstündən ölçün']]]};
$('sz').innerHTML=['m','w'].map(k=>`<div><div class="who"><h3>${SZ[k][0]}</h3><span>${SZ[k][1]}</span></div><dl>${SZ[k][2].map(r=>`<div class="sr"><dt>${r[0]}</dt><dd><b>${r[1]}</b><small>${r[2]}</small></dd></div>`).join('')}</dl></div>`).join('');
const fill=e=>e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%');
function kg(){const v=+$('kg').value,h=v>=86;fill($('kg'));$('kgv').innerHTML=`${v}<small>kq</small>`;
 $('kgt').innerHTML=[['Xizəyin uzunluğu','168–172 sm','çəki dəyişsə də eyni qalır'],['Xizəyin sərtliyi',h?'orta-sərt, metal və ya karbon laylı':'orta',h?'Atomic Redster Q Ti və ya Forza sürətdə titrəmir. Völkl də aparır, amma yumşaq hiss olunar':'Völkl Deacon 7.2 tam bəs edir'],['Ayaqqabının sərtliyi',h?'100–110':'90–100',h?'yumşağı ağırlığın altında qabağa çökür':'daha sərti gücünüzü boş yerə alar'],['Bərkitmə','usta qurur','hər iki çəkinizi deyin. Mövsüm ərzində 5 kilodan çox dəyişsəniz, yenidən yoxlatdırın'],['Şalvarın beli',h?'kəmər açıq':'kəmər sıxılmış','92–96 sm bel və çiyin bağı hər iki halda işləyir']].map(r=>`<div><dt>${r[0]}</dt><dd><b>${r[1]}</b><small>${r[2]}</small></dd></div>`).join('')}
$('kg').oninput=kg;

/* ---------- ayaq ---------- */
const FT={m:{a:26,b:29,v:27.4,l:[['veloce',[25.5,26,26.5,27,27.5]],['sport90',[25,25.5,26,26.5,27,27.5,28,28.5,29,29.5]],['speed110',[25,26,26.5,28]],['lange',[26.5,27,28,29.5]]]},w:{a:21.5,b:24.5,v:22.4,l:[['mach',[22.5,23,23.5]],['speed85',[23,24]],['speed95',[22,22.5,23,23.5,24]]]}};
let fw='m';
const mondo=v=>Math.ceil(v*2-.2001)/2;
function foot(){const f=FT[fw],v=f.v,s=mondo(v),sh=Math.floor(s);$('fv').innerHTML=`${ez(v)}<small>sm ayaq</small>`;fill($('fr'));
 $('fres').className='res';$('fres').innerHTML=`Ölçü ${ez(s)}. Bərk qabığı ${sh} və ${sh},5 üçün eynidir, fərq yalnız içlikdədir.`;
 $('fb').innerHTML=f.l.filter(x=>x[1].includes(s)).slice(0,3).map(x=>row(it(x[0],ez(s)))).join('')||'<p>Bu ölçüdə seçdiyim modellər qalmayıb.</p>';
 const k=15.6,x0=92,y=262,w=v*k,H=88+w*.05;
 const gx=x0+w,mk=n=>`<line x1="${x0+n*k}" y1="${y+6}" x2="${x0+n*k}" y2="${y+(n%5?16:28)}" stroke="#0b1c33" stroke-width="${n%5?1.5:3}"/>${n%5?'':`<text x="${x0+n*k}" y="${y+50}" text-anchor="middle" font-weight="800" font-size="16" fill="#0b1c33">${n}</text>`}`;
 $('fsvg').innerHTML=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c7a4"/><stop offset=".6" stop-color="#e2a87f"/><stop offset="1" stop-color="#c58560"/></linearGradient><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#b9c9dc"/><stop offset="1" stop-color="#e6eef8"/></linearGradient></defs>
 <rect x="${x0-46}" y="10" width="46" height="${y-4}" fill="url(#wl)"/><rect x="${x0-46}" y="${y+4}" width="${640-x0+40}" height="3" fill="#0b1c33"/>
 <ellipse cx="${x0+w*.52}" cy="${y+3}" rx="${w*.5}" ry="6" fill="rgba(11,28,51,.18)"/>
 <path d="M${x0+18} 10C${x0+20} 70 ${x0+20} 110 ${x0+10} ${y-78}C${x0-1} ${y-52} ${x0-1} ${y-20} ${x0+4} ${y-8}Q${x0+10} ${y+2} ${x0+36} ${y+2}C${x0+w*.34} ${y+1} ${x0+w*.4} ${y-14} ${x0+w*.55} ${y-9}C${x0+w*.66} ${y-2} ${x0+w*.76} ${y+3} ${x0+w*.86} ${y+2}L${gx-9} ${y+2}Q${gx+1} ${y-2} ${gx} ${y-13}Q${gx-3} ${y-27} ${gx-24} ${y-30}C${x0+w*.76} ${y-42} ${x0+w*.55} ${y-H*.8} ${x0+w*.42} ${y-H-14}C${x0+w*.34} ${y-H-46} ${x0+w*.31} 60 ${x0+w*.32} 10Z" fill="url(#sk)"/>
 <path d="M${gx-20} ${y-27}q14 3 15 13" fill="none" stroke="#fbe6d6" stroke-width="5" stroke-linecap="round"/><path d="M${x0+w*.27} ${y-88}q9 12 0 22" fill="none" stroke="#b9775a" stroke-width="3" stroke-linecap="round" opacity=".6"/>
 ${Array.from({length:32},(_,n)=>mk(n)).join('')}
 <line x1="${gx}" y1="${y-120}" x2="${gx}" y2="${y+28}" stroke="#e3341b" stroke-width="4"/><text x="${gx}" y="${y-132}" text-anchor="middle" font-weight="900" font-size="26" fill="#e3341b">${ez(v)}</text>`}
$('fr').oninput=e=>{FT[fw].v=+e.target.value;foot()};
function setF(k){fw=k;const f=FT[k],r=$('fr');r.min=f.a;r.max=f.b;r.value=f.v;document.querySelectorAll('.fseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==k));foot()}
document.querySelector('.fseg').onclick=e=>{const b=e.target.closest('button');if(b)setF(b.dataset.f)};
$('how').innerHTML=[['Ölçün','Axşam, xizək corabında, ayaq üstə. Dabanı divara söykəyin, ən uzun barmağa qədər ölçün. İki ayaqdan böyüyünü götürün.'],['Gələndə yoxlayın','İçliyi çıxarın, barmaqları qabığın ucuna dirəyin. Dabanın arxasında 1–1,5 sm boşluq qalmalıdır. 2 sm-dən çoxdursa, böyükdür.'],['Baldırı da ölçün','İdmançı baldırı iri olur. Ayaqqabı yuxarıdan bağlanmırsa, ölçü düz olsa da olmaz. Enli modeli Nordica Sportmachine-dir.']].map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('');

/* ---------- şalvar ayaqqabının üstündə ---------- */
$('pbt').src=P.speed110.i;
/* sol kənar və sağ kənar nöqtələri, yuxarıdan aşağı */
const PS={over:{l:[[168,0],[160,130],[142,250],[118,360],[96,470],[88,560]],r:[[372,0],[366,130],[366,250],[392,360],[424,450],[446,520]],a:.93},
catch:{l:[[168,0],[158,110],[138,200],[128,262],[150,300],[142,330]],r:[[372,0],[370,110],[388,200],[398,258],[366,296],[384,322]],a:1},
under:{l:[[168,0],[172,60],[178,110],[182,150],[186,182],[188,206]],r:[[372,0],[352,60],[338,110],[330,150],[326,182],[324,206]],a:1}};
const PT={under:['Ayaqqabının içində qalır','Balaq bərk qabıqla ayağın arasına girir. Qat baldırı kəsir, qar yuxarıdan içəri dolur, ayaq isə donur.','Heç vaxt belə bağlamayın. Ayaqqabının içində yalnız corab və nazik alt qat olmalıdır.'],catch:['Toqqaya ilişir','Balaq dardır və ya qısadır: qabaqda toqqanın üstündə yığılır. Dizi bükəndə yuxarı dartılır, toqqanı aça da bilər.','Dar biçimli şalvar götürməyin. Balaqda zəncirbənd və ya enlənən parça olmalıdır.'],over:['Üstündən rahat keçir','İçdəki rezinli qar manjeti ayaqqabının üstünə çəkilir. Çöl balaq bütün toqqaları örtür və altlıqdan bir az yuxarıda bitir.','Ayaqqabı geyinib oturub-durun: dizi bükəndə balaq toqqaların altına qalxmamalı, düz duranda dabanın altına düşməməlidir.']};
$('pseg').innerHTML=[['under','İçində'],['catch','İlişir'],['over','Üstündə']].map(x=>`<button data-p="${x[0]}">${x[1]}</button>`).join('');
let pc=JSON.parse(JSON.stringify(PS.under)),pr=0;
const cv=p=>p.slice(1).map((q,i)=>{const a=p[i],m=(a[1]+q[1])/2;return`C${a[0]} ${m} ${q[0]} ${m} ${q[0]} ${q[1]}`}).join('');
function pdraw(k){const s=pc,l=s.l,r=[...s.r].reverse(),b=l[5],c=s.r[5];
 const d=`M${l[0]}${cv(l)}Q${(b[0]+c[0])/2} ${Math.max(b[1],c[1])+16} ${c[0]} ${c[1]}${cv(r)}Z`,mid=(t,i)=>[l[i][0]+(s.r[i][0]-l[i][0])*t,l[i][1]+(s.r[i][1]-l[i][1])*t],fold=t=>`M${mid(t,0)}${cv([0,1,2,3,4,5].map(i=>mid(t,i)))}`;
 $('psvg').innerHTML=`<defs><linearGradient id="fb1" x1="0" x2="1"><stop offset="0" stop-color="#0c3f8e"/><stop offset=".3" stop-color="#2b7bea"/><stop offset=".62" stop-color="#1762d0"/><stop offset="1" stop-color="#0a3172"/></linearGradient><filter id="ds" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#0b1c33" flood-opacity=".35"/></filter></defs>
 <g opacity="${s.a}" filter="url(#ds)"><path d="${d}" fill="url(#fb1)"/><path d="${fold(.24)}" fill="none" stroke="#0a3172" stroke-width="7" opacity=".35"/><path d="${fold(.3)}" fill="none" stroke="#8dbcff" stroke-width="4" opacity=".45"/><path d="${fold(.7)}" fill="none" stroke="#082a63" stroke-width="9" opacity=".3"/>
 <path d="${fold(.5)}" fill="none" stroke="#06204d" stroke-width="3" stroke-dasharray="5 4" opacity="${k=='over'?.75:0}"/><path d="M${b[0]+3} ${b[1]-12}Q${(b[0]+c[0])/2} ${Math.max(b[1],c[1])+4} ${c[0]-3} ${c[1]-12}" fill="none" stroke="#bcd6ff" stroke-width="3" opacity=".7"/></g>
 ${k=='catch'?'<g fill="none" stroke="#e3341b" stroke-width="6"><ellipse cx="372" cy="306" rx="52" ry="40"/></g>':k=='under'?'<g fill="none" stroke="#e3341b" stroke-width="6"><ellipse cx="256" cy="200" rx="104" ry="34"/></g>':''}`}
function pants(k){document.querySelectorAll('#pseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==k));const t=PT[k];$('ptx').innerHTML=`<h3 style="color:var(${k=='over'?'--ok':'--red'})">${t[0]}</h3><p>${t[1]}</p><p><b>${t[2]}</b></p>`;
 const a=JSON.parse(JSON.stringify(pc)),z=PS[k],t0=performance.now(),D=calm?1:750,id=++pr;const f=n=>{if(id!=pr)return;let u=cl((n-t0)/D,0,1);u=u*u*(3-2*u);for(const s of['l','r'])pc[s]=a[s].map((p,i)=>p.map((v,j)=>v+(z[s][i][j]-v)*u));pc.a=a.a+(z.a-a.a)*u;pdraw(u>.8?k:'');u<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
$('pseg').onclick=e=>{const b=e.target.closest('button');if(b){pseen=1;pants(b.dataset.p)}};let pseen=0;
function calc(){const a=+$('c1').value,b=+$('c2').value*2,d=b-a;fill($('c1'));fill($('c2'));$('c1v').textContent=a+' sm';$('c2v').textContent=ez(b/2)+' sm, çevrəsi '+ez(b)+' sm';const r=$('cr');r.className='res '+(d>=3?'ok':'no');r.textContent=d>=5?`Rahat keçir, ${ez(d)} sm ehtiyat qalır.`:d>=3?`Keçir, ${ez(d)} sm ehtiyat bəsdir.`:d>=0?`Çox dardır, cəmi ${ez(d)} sm qalır. Yalnız balağı zəncirbəndlə açılırsa keçər.`:`Keçmir, ${ez(-d)} sm çatmır.`}
$('c1').oninput=$('c2').oninput=calc;

/* ---------- xizəklər ---------- */
$('skis').innerHTML=[['m',['volkl','elan22','forza','atomic'],['Qiymətinə görə ən yaxşısı','Ən təzə modellərin ucuzu','85 kilodan yuxarı üçün','Ən güclüsü, ən bahalısı']],['w',['nova','elan4','quartz','belle'],['Qiymətinə görə ən yaxşısı','Daha ucuzu, üstündə iz olacaq','Ən təzəsi','Sürəti sevirsə']]].map(([k,a,t])=>`<div><div class="who"><h3>${NM[k]}</h3><span>${k=='m'?'168–172 sm':'156–158 sm'}</span></div>${a.map((x,i)=>row({...P[x],d:`<b style="display:inline;color:var(--ink)">${t[i]}.</b> ${P[x].d}`})).join('')}</div>`).join('');

/* ---------- ölkələr ---------- */
const MK=[["Avropa", "Freeglisse (Fransa): Völkl 172 sm 269 ₼, ayaqqabı 107 ₼. Skizaak (Hollandiya): 2025–2026 modelləri 360–721 ₼. Geyim: Sellpy (Almaniya).", "Ən böyük seçim, vəziyyət dərəcəsi yazılır, kilosu 8,35 €-dan gəlir. Freeglisse rəyləri 4,4/5 (602 rəy), əsas şikayət A dərəcəsinin cızıqlı çıxmasıdır.", "Buradan alın", "--ok"], ["Türkiyə", "<a href=\"https://www.letgo.com/item/temiz-167-cm-salomon-s-force-kayak-iid-1737736774\" target=\"_blank\" rel=\"noopener noreferrer\">Salomon S/Force 167 sm</a> ≈ 690 ₼, <a href=\"https://www.letgo.com/item/sfrdan-farksz-156-rossignol-p400-carbon-kayak-iid-1737078902\" target=\"_blank\" rel=\"noopener noreferrer\">Rossignol Pursuit 156 sm</a> ≈ 660 ₼, <a href=\"https://www.letgo.com/item/kayak-batonu-iid-1725018227\" target=\"_blank\" rel=\"noopener noreferrer\">çubuq 115 sm</a> ≈ 65 ₼.", "Yol qısadır, amma fərdi satıcılardır: dərəcə və qaytarma yoxdur, xizək Avropadakından bahadır. Sahibinden və Dolap avtomatik yoxlamanı bağlayıb, onlara baxa bilmədim.", "Videodan sonra", "--ink"], ["Amerika", "<a href=\"https://geartrade.com/products/salomon-s-force-sx-skis-2024-w-salomon-m10-demo-bindings-16-1761740\" target=\"_blank\" rel=\"noopener noreferrer\">Salomon S/Force SX 167 sm</a> 557 ₼, <a href=\"https://www.evo.com/products/292732-k2-disruption-76c-w-skis-er3-10-compact-demo-ski-bindings-women-s-2025-used\" target=\"_blank\" rel=\"noopener noreferrer\">K2 Disruption qadın 156 sm</a> 418 ₼, <a href=\"https://www.evo.com/products/254271-atomic-hawx-prime-110-gw-ski-boots-2025-used\" target=\"_blank\" rel=\"noopener noreferrer\">Atomic Hawx 27,5</a> 357 ₼.", "Mallar təzədir və yaxşı təsvir olunub. Kargonun kilosu 9,70 $-dan başlayır, ikinizin xizəyi və ayaqqabısı ən azı 2155 ₼ edir.", "Bahadır", "--red"], ["Çin", "<a href=\"https://www.gsousnow.com/products/mens-black-insulated-baggy-snow-pants-with-detachable-suspenders-gs-2598-blk\" target=\"_blank\" rel=\"noopener noreferrer\">Gsou Snow kişi şalvarı</a> 159 ₼, <a href=\"https://www.gsousnow.com/products/womens-black-insulated-baggy-snow-pants-with-detachable-suspenders-gs-2599-blk\" target=\"_blank\" rel=\"noopener noreferrer\">qadın şalvarı</a> 154 ₼, <a href=\"https://www.gsousnow.com/products/womens-ice-blue-recycled-minimalist-insulated-snow-jacket-gs-wjk2690-cbl\" target=\"_blank\" rel=\"noopener noreferrer\">buz mavisi gödəkçə</a> 268 ₼.", "2-ci əl tapılmadı, bunlar təzədir. Şalvarın balağı ayaqqabı üçün düzgün qurulub: rezinli manjet, yan zəncirbənd. Rəylər mağazanın öz saytındandır. Çindən xizək, ayaqqabı və dəbilqə almayın.", "Yalnız geyim", "--ink"]];
$('mk').innerHTML=MK.map((r,i)=>`<div class="mr${i?'':' top'}"><h3>${r[0]}</h3><p>${r[1]}</p><p>${r[2]}</p><div class="v" style="color:var(${r[4]})">${r[3]}</div></div>`).join('');

/* ---------- xərc ---------- */
function cost(){const l={m:LOOKS[mi].m,w:LOOKS[wi].w};$('xn').textContent=$('lt').textContent.toLocaleLowerCase('az');let tot=0;
 const c=k=>{const a=l[k],s=a[0],b=a.slice(1),g=x=>x.reduce((q,p)=>q+p.kg*KG,0),A=s.e+g([s]),B=sum(b)+g(b),du=x=>Math.max(0,x*AZN-LIMIT)*.36,d=du(A)+du(B),t=(A+B)*AZN+d;tot+=t;
  return`<div><div class="who"><h3>${NM[k]}</h3><span class="num">≈ ${Math.round(t)} ₼</span></div><dl>${[[`Xizək`,am(s.e)],['Ayaqqabı, geyim, qalanları',am(sum(b))],['Kargo Almaniyadan Bakıya',am(g(a))],['Gömrük, iki aya bölünsə',Math.round(d)]].map(r=>`<div class="sr"><dt>${r[0]}</dt><dd>${r[1]?r[1]+' ₼':'yoxdur'}</dd></div>`).join('')}</dl></div>`};
 $('cost').innerHTML=c('m')+c('w')+`<div class="sr t" style="grid-column:1/-1;border:0;font-size:clamp(26px,4vw,44px)"><dt>İkiniz birlikdə</dt><dd class="num">≈ ${Math.round(tot)} ₼</dd></div>`}
$('plan').innerHTML=[['Bu gün','Ayağı, sinəni, beli, iç tikişi və başı ölçün. Şahdağda bir gün icarə ayaqqabısı geyinib içində yazılan ölçünü qeyd edin.'],['Yanvar','Xizəkləri sifariş edin, hərəniz öz adınıza bəyan edin. Freeglisse-dən təxminən 17 günə gəlir.'],['Fevral','Ayaqqabı və geyim. Ayrı ayda gələndə gömrüksüz limit yenidən açılır. Bərkitməni usta ayaqqabı gələndən sonra qurur.']].map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('');
$('cf').innerHTML='Gömrüksüz limit bir nəfərə təqvim ayında 300 $ (510 ₼), çatdırılma da içinə düşür. Artığına təxminən 36 % hesablanıb. Kargo 8,35 €/kq ilə, çəkilər qutu ilə birlikdə təxminidir. Fransadan və Hollandiyadan Almaniya ünvanına göndəriş haqqı daxil deyil: Skizaak 50 €-dan yuxarı Avropaya pulsuz yazır, Freeglisse haqqı sifariş zamanı göstərir. Manat Mərkəzi Bankın 30 dekabr məzənnəsi ilədir, 1 € = 1,8065 ₼.';

/* ---------- yoxlama ---------- */
$('chk').innerHTML=[['Ayaq ölçüldü','Santimetrlə, axşam, ayaq üstə, böyük ayaq'],['Sinə, bel, ombra, iç tikiş ölçüldü','Sellpy-də yazılan bel ölçüsü ilə tutuşdurun'],['Öz cütünüzün fotosu gəldi','Alıcılar yazır ki, A dərəcəsi bəzən cızıqlı çıxır. Kantı və altı görün'],['Altlıq bərkitməyə uyğundur','GripWalk altlıq adi köhnə bərkitmədə təhlükəlidir. Mağaza yazılı təsdiqləsin'],['Kargo 180 sm qutunu götürür','Maksimum uzunluğu heç bir şirkətin səhifəsində tapmadım, yazılı soruşun'],['Bərkitməni usta qurdu','Boy, çəki, yaş, səviyyə və altlıq uzunluğu ilə. Nömrəni internetdən götürməyin']].map(x=>`<li><button aria-pressed="false"><i><svg viewBox="0 0 20 20"><path d="m3 10.500 4.500 4.500L17 5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span><b>${x[0]}</b><small>${x[1]}</small></span></button></li>`).join('');
$('chk').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');try{localStorage.xizek=[...document.querySelectorAll('#chk button')].map(x=>x.getAttribute('aria-pressed')=='true'?1:0).join('')}catch(x){}};
try{[...(localStorage.xizek||'')].forEach((v,i)=>v=='1'&&document.querySelectorAll('#chk button')[i]?.setAttribute('aria-pressed','true'))}catch(x){}
const MSG=`Hello,

We would like to order used skis and boots. Before we pay, could you please confirm:

1. Skis: [model], length [172 / 156] cm, grade A. Please send photos of the exact pair: bases, edges and top.
2. Boots: [model], size [27.5 / 28 / 22.5 / 23]. Please send a photo of the sole and the boot sole length in mm.
3. Are these boots compatible with the bindings on these skis (Alpine ISO 5355 or GripWalk ISO 23223)?
4. Delivery price to an address in Germany and the size of the box.

Skier 1: 174 cm, 80-91 kg, intermediate. Skier 2: 167 cm, 58 kg, intermediate.

Thank you!`;
$('msg').textContent=MSG;$('cp').onclick=async e=>{let ok=1;try{await navigator.clipboard.writeText(MSG)}catch(x){ok=0;const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r)}e.target.textContent=ok?'Kopyalandı':'Seçildi, kopyalayın';setTimeout(()=>e.target.textContent='Mətni kopyala',2200)};
$('src').innerHTML='Mənbələr: <a href="https://www.sport-conrad.com/en/blog/ski-boot-size-mondopoint-table">Sport Conrad ölçü cədvəli</a>, <a href="https://www.nordica.com/assets/downloads/size-boot-en.pdf">Nordica</a>, <a href="https://www.evo.com/blogs/guides/ski-boot-size-chart-mondopoint-conversion">evo, ayaqqabı</a>, <a href="https://www.evo.com/guides/ski-boot-sole-binding-compatibility">evo, altlıq</a>, <a href="https://www.bergfreunde.eu/helly-hansen-size-chart/">Helly Hansen</a>, <a href="https://sg.salomon.com/pages/men-size-guide">Salomon</a>. Açılış videosu <a href="https://ruffali.github.io/sahdag-3d/">Şahdağ 3D</a> oyununun öz kadrlarındandır.';

/* ---------- qar ---------- */
function snow(cv,N,op){const x=cv.getContext('2d');let W,H,D,on=0,last=0,wx=0,f=[];const size=()=>{D=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D};
 const sp=document.createElement('canvas');sp.width=sp.height=32;{const g=sp.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.45,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32)}
 size();addEventListener('resize',size);f=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),z:Math.random()**2.2,p:Math.random()*6.3}));
 cv.parentElement.addEventListener('pointermove',e=>{wx+=cl(e.movementX||0,-30,30)*.012},{passive:true});
 const dr=t=>{if(!on)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;wx*=.97;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);for(const q of f){const s=2.5+q.z*15;q.y+=dt*(34+q.z*150)/H;q.x+=dt*(14+q.z*46+wx*90*(.3+q.z)+Math.sin(t/900+q.p)*16)/W;if(q.y>1.04){q.y=-.04;q.x=Math.random()}if(q.x>1.04)q.x-=1.08;if(q.x<-.04)q.x+=1.08;x.globalAlpha=op*(.95-q.z*.45);x.drawImage(sp,q.x*W-s/2,q.y*H-s/2,s,s)}requestAnimationFrame(dr)};
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on&&!calm){on=1;last=performance.now();requestAnimationFrame(dr)}else if(!v)on=0}).observe(cv)}
const small=innerWidth<700;snow($('snow'),small?70:150,.95);snow($('snow2'),small?45:95,.9);

/* ---------- görünəndə ---------- */
if(calm)$('hv').pause();new IntersectionObserver(e=>{if(!calm)e[0].isIntersecting?$('hv').play().catch(()=>0):$('hv').pause()}).observe($('hv'));
const NA=[...document.querySelectorAll('.nav a')],io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)NA.forEach(a=>{const o=a.hash=='#'+e.target.id;a.classList.toggle('on',o);if(o){const n=a.parentElement;n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}})}),{rootMargin:'-45% 0px -50% 0px'});NA.forEach(a=>io.observe(document.querySelector(a.hash)));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('main section:not(.stage) h2,.pair>div,.three li,.mr,.plan>div,.chk li,.kq').forEach(e=>{e.classList.add('rv');rv.observe(e)});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!pseen){setTimeout(()=>pseen||pants('catch'),1100);setTimeout(()=>pseen||pants('over'),3000)}}},{threshold:.4}).observe($('psvg'));
look(0,0);kg();setF('m');pants('under');calc();
