(function init(){
if(!document.body){document.addEventListener("DOMContentLoaded",init,{once:true});return}
const items=[["def", "定义", "Definition", "2463af"], ["axiom", "公理", "Axiom", "7046ad"], ["thm", "定理", "Theorem", "5146b9"], ["lem", "引理", "Lemma", "3b689f"], ["prop", "命题", "Proposition", "21558f"], ["cor", "推论", "Corollary", "10786e"], ["pf", "证明", "Proof", "243d5b"], ["ex", "例题", "Example", "28764a"], ["sol", "解答", "Solution", "177566"], ["cex", "反例", "Counterexample", "af3f46"], ["rem", "注记", "Remark", "925817"], ["conj", "猜想", "Conjecture", "8750a7"]];
if(window.__typoraMath)return;
window.__typoraMath=true;
const tag=k=>k==='pf'?'proof':'tm-'+k;
const panel=document.createElement('div');
panel.id='tm-panel';panel.hidden=true;
panel.style.cssText='position:fixed;z-index:2147483647;box-sizing:border-box;width:224px;max-width:96vw;max-height:90vh;overflow:auto;background:#fafafa;border:0;border-radius:10px;padding:4px 3px;box-shadow:0 3px 9px #0002;color:#111;font:600 12px "Microsoft YaHei UI",sans-serif';
document.body.append(panel);
let timer,anchor;
function closePanel(){
 clearTimeout(timer);panel.hidden=true;anchor=null
}
function later(){
 if(anchor){clearTimeout(timer);timer=setTimeout(closePanel,280)}
}
panel.onmouseenter=()=>clearTimeout(timer);
panel.onmouseleave=later;
window.addEventListener('blur',closePanel);
document.addEventListener('contextmenu',closePanel,true);
function showSub(li,menu){
 clearTimeout(timer);anchor=li;
 const label=li.querySelector('a');
 if(label){
 const style=getComputedStyle(label),base=getComputedStyle(menu);
 panel.style.fontFamily=style.fontFamily;
 panel.style.fontSize=style.fontSize;
 panel.style.fontWeight=style.fontWeight;
 const height=li.getBoundingClientRect().height;
 if(height>=20&&height<=52)panel.style.setProperty('--tm-row',height+'px');
 if(base.backgroundColor!=='rgba(0, 0, 0, 0)'&&base.backgroundColor!=='transparent')panel.style.backgroundColor=base.backgroundColor;
 if(base.boxShadow!=='none')panel.style.boxShadow=base.boxShadow;
 if(parseFloat(base.borderRadius)>0)panel.style.borderRadius=base.borderRadius;
 }
 const box=menu.getBoundingClientRect(),row=li.getBoundingClientRect();
 panel.hidden=false;
 const width=panel.offsetWidth;
 const left=innerWidth-box.right>=width+6||innerWidth-box.right>=box.left?box.right-1:box.left-width+1;
 open(left,row.top-6)
}
let saved;
function current(){
 const s=getSelection();if(!s.rangeCount||!s.isCollapsed)return;
 const r=s.getRangeAt(0),p=r.startContainer.nodeType===3?r.startContainer.parentElement:r.startContainer;
 if(p.closest('#write > p')&&!p.closest('code,.md-math,.md-inline-math,.md-link'))return r.cloneRange()
}
function insert(item,r){
 panel.hidden=true;
 if(!r?.startContainer.isConnected||typeof window.File?.editor?.insertText!=='function')return alert('请在普通正文段落中放置光标。若版本不兼容，请复制示例模板。');
 const s=getSelection();s.removeAllRanges();s.addRange(r);
 const [k,c]=item;
 const p=(r.startContainer.nodeType===3?r.startContainer.parentElement:r.startContainer).closest('p');
 const blank=!p.textContent.replace(/[\u200b\uFEFF]/g,'').trim()||!r.collapsed;
 File.editor.insertText((blank?'':'\n\n')+'> ['+c+'](#'+tag(k)+')\n>\n> 正文'+(blank?'':'\n\n'));
}
function open(x,y){
 panel.hidden=false;
 panel.style.left=Math.max(0,Math.min(x,innerWidth-panel.offsetWidth-6))+'px';
 panel.style.top=Math.max(0,Math.min(y,innerHeight-panel.offsetHeight-6))+'px'
}
items.forEach(item=>{
 const [k,c,en,h]=item,b=document.createElement('button');
 b.style.cssText='display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;width:100%;height:var(--tm-row,29px);padding:0 20px 0 23px;border:0;box-shadow:none;background:transparent;border-radius:9px;color:#101010;cursor:default;font:inherit;white-space:nowrap';
 b.textContent=c;b.title=en;b.setAttribute('aria-label',c+' '+en);
 const code=document.createElement('span');code.textContent='/'+k;code.style.cssText='font:400 1em Consolas,monospace;color:inherit;opacity:.82';b.append(code);
 b.onmouseenter=()=>{b.style.background='#bed9f9';b.style.color='#1268cb'};
 b.onmouseleave=()=>{b.style.background='transparent';b.style.color='#101010'};
 b.onmousedown=e=>{e.preventDefault();e.stopPropagation()};
 b.onclick=e=>{
 e.stopPropagation();const fromMenu=anchor;closePanel();
 if(fromMenu)try{window.File?.editor?.contextMenu?.hide?.()}catch{}
 insert(item,saved)
 };panel.append(b)
});
document.addEventListener('mousedown',e=>{if(!panel.contains(e.target))closePanel()},true);
document.addEventListener('contextmenu',e=>{
 if(!e.target.closest('#write'))return;
 const prev=current();
 setTimeout(()=>{
 const menu=document.querySelector('#context-menu');if(!menu)return;
 menu.querySelector('#tm-entry')?.remove();
 const li=document.createElement('li');li.id='tm-entry';li.innerHTML='<a role="menuitem">数学环境<span aria-hidden="true" style="position:absolute;right:14px;font-size:.8em">▸</span></a>';
 li.onmousedown=ev=>{ev.preventDefault();ev.stopPropagation()};
 const expand=()=>{saved=prev||current();showSub(li,menu)};
 li.onmouseenter=expand;
 li.onmouseleave=later;
 li.onclick=ev=>{ev.preventDefault();ev.stopPropagation();expand()};
 menu.prepend(li)
 },0)
},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closePanel();return}
 if(e.isComposing||!e.target.closest('#write'))return;
 const r=current();if(!r)return;
 if(e.ctrlKey&&e.altKey&&e.code==='KeyM'){
 e.preventDefault();e.stopPropagation();closePanel();saved=r;const rect=r.getBoundingClientRect();open(rect.left,rect.bottom);return}
 if(e.key!==' '||e.ctrlKey||e.altKey||e.metaKey||r.startContainer.nodeType!==3)return;
 const n=r.startContainer,p=n.parentElement.closest('p'),v=n.data.slice(0,r.startOffset);
 if(p.textContent!==v||!/^\/[a-z]+$/.test(v))return;
 const item=items.find(a=>'/'+a[0]===v);if(!item)return;
 e.preventDefault();e.stopPropagation();r.setStart(n,0);insert(item,r)
},true);
document.addEventListener('click',e=>{
 const a=e.target.closest('#write blockquote > p:first-child a');if(!a)return;
 const href=a.getAttribute('href')||a.getAttribute('data-href');
 if(!items.some(x=>'#'+tag(x[0])===href))return;
 e.preventDefault();e.stopPropagation();if(e.altKey)a.closest('blockquote').classList.toggle('tm-fold')
},true)
})();
