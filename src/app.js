'use strict'
const $=id=>document.getElementById(id), clone=structuredClone, esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const base=(name,x=0,y=0)=>({name,x,y,angle:0,opacity:100,scale:100})
const pic=(name,key,w,x,y)=>({...base(name,x,y),key,w,brightness:100,contrast:100,saturate:100})
const txt=(name,text,size,x,y,color='#ffffff',font='Arial',weight=400)=>({...base(name,x,y),text,size,color,font,weight,spacing:0})
const names=['原版 · 日落双人组','蒙面行动','海滩夕阳']
const variants=presets.map(p=>p.variant)
let docs=clone(presets),index=0,d=docs[0],sel=2,zoom=1,historyList=[[],[],[]],future=[[],[],[]]
function content(l,i){
 const id='g'+i,c=esc(l.color),c2=esc(l.color2),grad=(a=0,b=1)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c2}" stop-opacity="${b}"/></linearGradient></defs>`
 if(l.key){
  const h=l.w*assets[l.key].ratio
  return `<image href="${assets[l.key].src}" width="${l.w}" height="${h}" x="${-l.w/2}" y="${-h/2}" style="filter:${l.white?'brightness(0) invert(1) ':''}brightness(${l.brightness}%) contrast(${l.contrast}%) saturate(${l.saturate}%)"/>`
 }
 if(l.text!==undefined){
 const r=Math.max(1,d.outer/2-(l.inset??3.55))
 const path=l.arc?`<defs><path id="rim${i}" d="M-${r} 0 A${r} ${r} 0 0 1 ${r} 0"/></defs>`:''
 const value=l.arc?`<textPath href="#rim${i}" startOffset="50%">${esc(l.text)}</textPath>`:esc(l.text)
 return path+`<text text-anchor="middle" ${l.italic?'font-style="italic"':''} ${l.length?'textLength="'+Number(l.length)+'" lengthAdjust="spacingAndGlyphs"':''} ${l.color==='#ffffff'&&d.k===0?'paint-order="stroke" stroke="#201327" stroke-opacity=".58" stroke-width=".14"':''} font-family="${esc(l.font)},sans-serif" font-size="${l.size}" font-weight="${l.weight}" letter-spacing="${l.spacing}" fill="${c}">${value}</text>`
 }
 switch(l.type){
 case 'serial':return `<rect x="-5" y="-2.38" width="10" height="4.76" fill="${c}" stroke="#13131a" stroke-width=".16"/>`
 case 'band':return `<rect x="-80" width="160" height="60" fill="${c}"/>`
 case 'veil':return grad(0,.96)+`<rect x="-76" y="-10" width="152" height="48.1" fill="url(#${id})"/>`
 }
}
function art(live=false){
 return d.layers.map((l,i)=>l.hidden?'':`<g ${live?'data-i="'+i+'"':''} opacity="${l.opacity/100}" transform="translate(${l.x} ${l.y}) rotate(${l.angle}) scale(${l.scale/100})">${content(l,i)}</g>`).join('')
}
const circle=(r,col,dash='')=>r>0?`<circle r="${r}" stroke="${col}" fill="none" stroke-width=".26" stroke-dasharray="${dash||'none'}"/>`:''
function disc(live=false){
 const r=d.outer/2,h=d.inner/2,b=live&&$('bleed').checked?d.bleed:0,R=r+b,H=Math.max(0,h-b)
 let overlay=''
 if(live&&$('guide').checked)overlay=circle(r-d.safe,'#39ffe5','1 1')+circle(h+d.safe,'#39ffe5','1 1')+'<path d="M-68 0H68M0 -68V68" stroke="#65e7dc" stroke-width=".15" stroke-dasharray="1 1"/>'
 if(live&&$('bleed').checked)overlay+=circle(d.disc/2,'#aaa')+circle(R,'#ffae48')+circle(H,'#ffae48')+circle(r,'#ff4687','2 1')+circle(h,'#ff4687','2 1')
 const path=t=>`M-${t} 0a${t} ${t} 0 1 0 ${2*t} 0a${t} ${t} 0 1 0 -${2*t} 0Z`
 return `<defs><clipPath id="cut"><path clip-rule="evenodd" d="${path(R)+(H?path(H):'')}"/></clipPath></defs><g clip-path="url(#cut)">${art(live)}</g><g pointer-events="none">${overlay}</g>`
}
const positions=()=>[[d.cx,d.cy],[d.cx2,d.cy2]].slice(0,d.copies)
function svg(body,w,h,unit='mm',view=[-w/2,-h/2,w,h]){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}${unit}" height="${h}${unit}" viewBox="${view.join(' ')}" color-interpolation="sRGB">${body}</svg>`
}
function preview(){
 const s=$('stage'),a=$('sheet').checked,n=Math.max(d.disc,d.outer+2*d.bleed)+10,w=a?210:n,h=a?297:n,t=Math.min((s.clientWidth-28)/w,(s.clientHeight-28)/h)*zoom
 const body=a?`<rect width="210" height="297" fill="white"/><defs><g id="design">${disc(true)}</g></defs>`+positions().map(([x,y])=>`<use href="#design" x="${x}" y="${y}"/>`).join(''):disc(true)
 $('canvas').innerHTML=svg(body,w*t,h*t,'px',a?[0,0,w,h]:[-w/2,-h/2,w,h])
 $('fit').textContent=zoom===1?'适合窗口':Math.round(zoom*100)+'%'
 $('status').textContent=valid()||(`Ø ${d.outer} / ${d.inner} mm　 ·　${d.dpi} DPI　 ·　${pixels()} px　 ·　sRGB`+($('guide').checked?'　青色安全线':'')+($('bleed').checked?'　粉色裁切 / 橙色出血':''))
}
function valid(a=$('sheet').checked){
 if(d.inner>=d.outer||d.outer>d.disc)return '请检查内径、外径和盘径'
 if(a){let r=d.disc/2
 if(positions().some(([x,y])=>x<r||x>210-r||y<r||y>297-r))return '碟片超出 A4 页面'
 if(d.copies===2&&Math.hypot(d.cx-d.cx2,d.cy-d.cy2)<d.disc)return '两个碟位重叠'}
 return ''
}
function field(o,k,name,min,max,step=.1){
 const v=o[k],p=o===d?'d':'l',opts=Array.isArray(min)
 return `<label>${name}${opts?`<select data-p="${p}" data-k="${k}">${min.map(n=>`<option ${n===v?'selected':''}>${n}</option>`).join('')}</select>`:`<input data-p="${p}" data-k="${k}" type="${typeof v==='number'?'number':k.startsWith('color')?'color':'text'}" value="${esc(v)}" ${typeof v==='number'?`min="${min}" max="${max}" step="${step}"`:''}>`}</label>`
}
function panels(){
 let l=d.layers[sel],f=(...a)=>field(l,...a),g=(...a)=>field(d,...a)
 $('undo').disabled=!historyList[index].length;$('redo').disabled=!future[index].length
 $('tabs').innerHTML=names.map((n,i)=>`<button class="${i===index?'active':''}" onclick="switchTo(${i})"><b>A${i+1}</b>${n}</button>`).join('')
 $('count').textContent=d.layers.length
 $('layers').innerHTML=d.layers.map((v,i)=>`<div class="layer ${sel===i?'active':''}"><button title="显示或隐藏" onclick="toggle(${i})">${v.hidden?'○':'●'}</button><button class="grow" onclick="sel=${i};panels()">${esc(v.name)}</button></div>`).reverse().join('')
 $('props').innerHTML='<h3>图层属性</h3>'+f('name','名称')+f('x','X · mm',-500,500)+f('y','Y · mm',-500,500)+f('scale','缩放 %',1,1000,1)+f('angle','旋转 °',-360,360)+f('opacity','不透明度 %',0,100,1)+
 (l.key?f('w','宽度 mm',.1,600)+f('brightness','亮度 %',0,300,1)+f('contrast','对比度 %',0,300,1)+f('saturate','饱和度 %',0,300,1)+`<button onclick="replaceImage()">替换图片</button><p>${assets[l.key].px?'原图有效分辨率约 '+Math.round(assets[l.key].px*2540/l.w/l.scale)+' DPI':'矢量素材'}</p>`:'')+
 (l.text!==undefined?f('text','内容')+f('font','本机字体')+f('size','字号 mm',.1,100,.01)+f('weight','字重',[300,400,500,600,700,800,900])+f('spacing','字距 mm',-5,10,.001)+(l.inset!=null?f('inset','弧线内缩 mm',0,25,.01):'')+(l.length?f('length','文字宽 mm',1,300,.01):''):'')+(l.color?f('color','颜色'):'')+(l.color2?f('color2','渐变末色'):'')
 $('settings').innerHTML='<h3>碟面规格 <small>mm</small></h3>'+g('disc','光盘直径',10,300)+g('outer','打印外径',1,300)+g('inner','打印内径',0,299)+g('safe','安全距离',0,20)+g('bleed','出血预览',0,15)+g('dpi','输出 DPI',[300,600])
 $('layout').innerHTML='<h3>A4 标签定位 <small>mm</small></h3>'+g('copies','碟位数量',[1,2])+g('cx','① 中心 X',0,210)+g('cy','① 中心 Y',0,297)+(d.copies===2?g('cx2','② 中心 X',0,210)+g('cy2','② 中心 Y',0,297):'')+'<p>从纸张左上角量至孔心。先用普通纸打印校准 PDF，选择实际大小 100%。</p>'
}
function render(){panels();preview()}
function switchTo(i){index=i;d=docs[i];sel=Math.max(0,d.layers.findIndex(l=>l.key==='gta'));render()}
function checkpoint(){const a=historyList[index];a.push(clone(d));if(a.length>60)a.shift();future[index]=[];$('undo').disabled=false;$('redo').disabled=true}
function restore(a,b){if(!a[index].length)return;b[index].push(d);docs[index]=d=a[index].pop();sel=Math.min(sel,d.layers.length-1);render()}
$('undo').onclick=()=>restore(historyList,future);$('redo').onclick=()=>restore(future,historyList)
function toggle(i){checkpoint();d.layers[i].hidden=!d.layers[i].hidden;render()}
function move(delta){let j=sel+delta;if(!d.layers[j])return;checkpoint();d.layers.splice(j,0,d.layers.splice(sel,1)[0]);sel=j;render()}
function add(l){checkpoint();sel=d.layers.push(l)-1;render()}
function addText(){add(txt('新文字','VICE CITY',5,0,-22))}
function copyLayer(){let l=clone(d.layers[sel]);l.name+=' 副本';add(l)}
function removeLayer(){if(d.layers.length<2)return;checkpoint();d.layers.splice(sel,1);sel=Math.max(0,sel-1);render()}
document.addEventListener('input',e=>{
 const u=e.target,{p,k}=u.dataset;if(!p)return
 let o=p==='d'?d:d.layers[sel],v=u.value
 if(typeof o[k]==='number'){if(!v||u.validity.rangeOverflow||u.validity.rangeUnderflow)return;v=+v}
 if(!u.dataset.edit){checkpoint();u.dataset.edit=1}
 o[k]=v
 if(p==='l'&&o.key&&assets[o.key].px)$('props').querySelector('p').textContent='原图有效分辨率约 '+Math.round(assets[o.key].px*2540/o.w/o.scale)+' DPI'
 preview()
})
document.addEventListener('change',e=>{if(e.target.dataset.p&&e.target.tagName==='SELECT')panels()})
document.addEventListener('focusout',e=>{if(e.target.dataset.p){delete e.target.dataset.edit;const el=e.target,o=el.dataset.p==='d'?d:d.layers[sel];if(o)el.value=o[el.dataset.k];if(el.dataset.k==='name')$('layers').querySelector('.active .grow').textContent=el.value}})
for(let id of ['guide','bleed','sheet'])$(id).onchange=preview
$('plus').onclick=()=>{zoom=Math.min(4,zoom+.25);preview()}
$('minus').onclick=()=>{zoom=Math.max(.5,zoom-.25);preview()}
$('fit').onclick=()=>{zoom=1;preview()}
let drag
$('canvas').onpointerdown=e=>{
 let g=e.target.closest('[data-i]');if(g&&d.layers[+g.dataset.i].type==='veil'&&+g.dataset.i!==sel){g=document.elementsFromPoint(e.clientX,e.clientY).map(v=>v.closest('[data-i]')).find(v=>v&&d.layers[+v.dataset.i].key)||g}if(!g||$('sheet').checked)return
 sel=+g.dataset.i;panels()
 drag={a:e.clientX,b:e.clientY,l:d.layers[sel],x:d.layers[sel].x,y:d.layers[sel].y,t:$('canvas').firstChild.getScreenCTM().a}
 $('canvas').setPointerCapture(e.pointerId)
}
$('canvas').onpointermove=e=>{
 if(!drag)return
 if(!drag.moved){checkpoint();drag.moved=true}
 let {a,b,l,x,y,t}=drag
 l.x=+((e.clientX-a)/t+x).toFixed(2);l.y=+((e.clientY-b)/t+y).toFixed(2);preview()
}
$('canvas').onpointerup=$('canvas').onpointercancel=()=>{drag=null;panels()}
document.onkeydown=e=>{
 if(/INPUT|SELECT/.test(e.target.tagName))return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
}
function library(){
 $('library').replaceChildren()
 for(const [key,a] of Object.entries(assets)){
 const img=new Image();img.src=a.src;img.title=key;img.onclick=()=>add(pic(key,key,a.px?118:30,0,0));$('library').append(img)}
}
function pick(id){$(id).value='';$(id).click()}
let replacing=false
function replaceImage(){replacing=true;pick('import')}
$('import').oncancel=()=>replacing=false
$('import').onchange=async e=>{
 try{for(let file of e.target.files){
 const src=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)})
 const img=new Image();img.src=src;await img.decode()
 const key='user_'+crypto.randomUUID()
 assets[key]={src,ratio:img.naturalHeight/img.naturalWidth,px:file.type.includes('svg')?0:img.naturalWidth}
 if(replacing){checkpoint();Object.assign(d.layers[sel],{key,name:file.name});render();break}
 add(pic(file.name,key,80,0,0))
 }}catch(err){alert('请使用可解码的本地图片')}finally{replacing=false;library()}
}
function download(data,name,type){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function save(){
 const extra={}
 for(const l of d.layers)if(l.key?.startsWith('user_'))extra[l.key]=assets[l.key]
 download(JSON.stringify({...d,extra},null,2),variants[index]+'.json','application/json')
}
$('load').onchange=async e=>{
 try{
 const obj=JSON.parse(await e.target.files[0].text()),extra=obj.extra||{};delete obj.extra
 if(obj.version!==1||obj.k!==0||!obj.layers?.length)throw Error()
 for(let [key,a] of Object.entries(extra))if(!/^user_[\w-]+$/.test(key)||!/^data:image\/[\w+.-]+;base64,[a-z0-9+/=]+$/i.test(a.src))throw Error()
 for(const [k,v] of Object.entries(presets[0]))if(typeof v==='number'&&!Number.isFinite(obj[k]))throw Error()
 for(const l of obj.layers){
 for(const key of ['x','y','angle','scale','opacity','w','brightness','contrast','saturate','size','spacing','weight'])if(key in l&&!Number.isFinite(l[key]))throw Error()
 if(l.key&&!assets[l.key]&&!extra[l.key])throw Error()
 }
 const slot=obj.variant==null?Math.max(0,presets.findIndex(p=>obj.layers.some(l=>l.key===p.layers[0].key))):variants.indexOf(obj.variant)
 if(slot<0)throw Error()
 obj.variant=variants[slot]
 Object.assign(assets,extra);index=slot;d=docs[index];checkpoint();docs[index]=obj;switchTo(index);library()
 }catch(err){alert('无法打开项目，请检查版本和素材。')}
}
const pixels=()=>Math.round(d.outer*d.dpi/25.4)
function vector(){return svg(disc(),d.outer,d.outer)}
// Write pHYs and sRGB chunks after IHDR, replacing any browser defaults.
function density(bytes,dpi){
 function chunk(type,data){
 const a=new Uint8Array(data.length+12),view=new DataView(a.buffer)
 view.setUint32(0,data.length);a.set(new TextEncoder().encode(type),4);a.set(data,8)
 let crc=-1
 for(let b of a.subarray(4,-4)){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 view.setUint32(a.length-4,~crc);return a
 }
 const p=new Uint8Array(9),v=new DataView(p.buffer);v.setUint32(0,Math.round(dpi/.0254));v.setUint32(4,v.getUint32(0));p[8]=1
 const parts=[bytes.slice(0,33),chunk('sRGB',[0]),chunk('pHYs',p)]
 for(let i=33;i<bytes.length;){const n=new DataView(bytes.buffer).getUint32(i)+12
 if(!['pHYs','sRGB','iCCP'].includes(String.fromCharCode(...bytes.slice(i+4,i+8))))parts.push(bytes.slice(i,i+n));i+=n}
 return new Blob(parts,{type:'image/png'})
}
async function raster(){
 const n=pixels(),r=d.outer/2,img=new Image(),c=document.createElement('canvas')
 c.width=c.height=n
 const u=URL.createObjectURL(new Blob([svg(disc(),n,n,'px',[-r,-r,2*r,2*r])],{type:'image/svg+xml'}))
 try{img.src=u;await img.decode();let ctx=c.getContext('2d',{colorSpace:'srgb'});ctx.drawImage(img,0,0,n,n)
 const blob=await new Promise(ok=>c.toBlob(ok,'image/png'))
 return density(new Uint8Array(await blob.arrayBuffer()),d.dpi)
 }finally{URL.revokeObjectURL(u)}
}
async function pdf(sheet,cal=false,png){
 const {PDFDocument,PDFName,PDFDict}=PDFLib,doc=await PDFDocument.create(),mm=72/25.4
 const w=sheet?210:d.outer,h=sheet?297:d.outer,page=doc.addPage([w*mm,h*mm])
 const prefs=doc.catalog.getOrCreateViewerPreferences();prefs.setPrintScaling(PDFLib.PrintScaling.None)
 const img=cal?null:await doc.embedPng(await (png||await raster()).arrayBuffer())
 function line(x,y,a,b){page.drawLine({start:{x:x*mm,y:y*mm},end:{x:a*mm,y:b*mm},thickness:.45})}
 // Avoid dark interpolation fringes on white stock while keeping the soft mask.
 if(img){
  const {rgbChannel:rgb,alphaChannel:alpha}=img.embedder.image
  if(alpha)for(let i=0;i<alpha.length;i++)if(!alpha[i])rgb.fill(255,i*3,i*3+3)
 }
 for(let [x,y] of sheet?positions():[[w/2,h/2]]){
 y=h-y
 if(cal){
 for(let diam of new Set([d.outer,d.inner,d.disc]))if(diam)page.drawCircle({x:x*mm,y:y*mm,size:diam*mm/2,borderWidth:.45,borderColor:PDFLib.rgb(.25,.25,.25)})
 line(x-4,y,x+4,y);line(x,y-4,x,y+4)
 }else page.drawImage(img,{x:(x-d.outer/2)*mm,y:(y-d.outer/2)*mm,width:d.outer*mm,height:d.outer*mm})
 }
 if(cal){line(55,148.5,155,148.5);for(let x=55;x<=155;x+=10)line(x,147,x,150)
 page.drawText('100 mm   /   A4   /   100%   /   NO FIT',{x:88*mm,y:151*mm,size:7})}
 return doc.save()
}
$('out').onclick=async()=>{
 const fmt=$('format').value,a=fmt==='A4 PDF'||fmt==='校准 PDF'
 if(valid(a))return alert(valid(a))
 $('out').disabled=true;$('out').textContent='处理中'
 document.querySelector('main').inert=true
 try{const name='GTAVI-'+variants[index]+'-'+d.dpi
 if(fmt==='PNG')download(await raster(),name+'.png','image/png')
 else if(fmt==='SVG')download(vector(),name+'.svg','image/svg+xml')
 else download(await pdf(a,fmt==='校准 PDF'),name+'-'+fmt+'.pdf','application/pdf')
 }catch(e){alert(e.message)}finally{$('out').disabled=false;$('out').textContent='导出 ↓';document.querySelector('main').inert=false}
}
library();render();new ResizeObserver(preview).observe($('stage'))
