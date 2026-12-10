/* Shared scoreboard for host.html and overlay.html.
   A hunt: {title, start, bonuses:[{slot, bet, bal, payout, slug}]}
   bal = balance right after buying that bonus. Cost of the hunt = start - latest bal. */
(function(){
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>{const v=Number(n)||0;return (v<0?'−':'')+'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})};
const isOpen=b=>b.payout!=null;
const xOf=b=>isOpen(b)&&b.bet>0?b.payout/b.bet:null;

function calc(S){
  const B=S.bonuses||[],op=B.filter(isOpen);
  const bets=B.reduce((a,b)=>a+b.bet,0),won=op.reduce((a,b)=>a+b.payout,0);
  const left=B.filter(b=>!isOpen(b)).reduce((a,b)=>a+b.bet,0),opBets=op.reduce((a,b)=>a+b.bet,0);
  let lastBal=null;for(const b of B)if(b.bal!=null)lastBal=b.bal;
  const spent=S.start!=null&&lastBal!=null?S.start-lastBal:null;
  let best=null;for(const b of op){const x=xOf(b);if(x!=null&&(!best||x>best.x))best={x,slot:b.slot,payout:b.payout}}
  // cost of each bonus = previous balance - its balance (the first one starts from the start balance)
  let prev=S.start;const costs=B.map(b=>{const c=prev!=null&&b.bal!=null?prev-b.bal:null;if(b.bal!=null)prev=b.bal;return c});
  return {won,spent,bets,lastBal,costs,best,opened:op.length,
    startBE:spent!=null&&bets>0?spent/bets:null,
    curBE:spent!=null&&left>0?(spent-won)/left:null,
    avg:opBets>0?won/opBets:null,
    profit:spent!=null?won-spent:null};
}

/* el: {title,status,beX,beLbl,beSub,stats,slip,picks} elements
   picks: [{slot,name,url}] ; link(b) -> url or '' */
function render(el,S,picks,link){
  const c=calc(S),B=S.bonuses||[];
  el.title.textContent=S.title||'Bonus hunt';
  const fin=B.length&&c.opened===B.length;
  el.beLbl.textContent='Break-even';
  if(!B.length){el.beX.textContent='–';el.beSub.textContent=S.start!=null?'Start '+usd(S.start)+' · waiting for bonuses':'Waiting for bonuses'}
  else if(c.spent==null){el.beX.textContent='–';el.beSub.textContent='Waiting for start balance'}
  else if(fin){el.beLbl.textContent=c.profit>=0?'Profit':'Loss';el.beX.textContent=(c.profit>=0?'+':'')+usd(c.profit);el.beSub.textContent='All '+B.length+' bonuses opened · '+(c.spent>0?(c.won/c.spent).toFixed(2)+'x of cost':'')}
  else{
    if(c.curBE!=null&&c.curBE<=0){el.beLbl.textContent='Already in profit';el.beX.textContent='+'+usd(c.profit);el.beSub.textContent=(B.length-c.opened)+' still to open'}
    else{
      if(c.opened)el.beLbl.textContent='Needed average';
      el.beX.textContent=(c.curBE!=null?c.curBE.toFixed(1):'–')+'x';
      el.beSub.textContent=c.opened?'Started at '+(c.startBE!=null?c.startBE.toFixed(1)+'x':'–')+' · '+(B.length-c.opened)+' to open':'Start '+usd(S.start)+' · cost '+usd(c.spent);
    }
  }
  const st=[['Bonuses',B.length],['Opened',c.opened+' / '+B.length],['Cost',c.spent!=null?usd(c.spent):'–'],
            ['Won',usd(c.won)],['Avg x',c.avg!=null?c.avg.toFixed(1)+'x':'–'],['Best',c.best?c.best.x.toFixed(1)+'x':'–']];
  el.stats.innerHTML=st.map(([k,v])=>`<div class="stat"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('');
  const nx=B.findIndex(b=>!isOpen(b));
  el.slip.innerHTML=B.length?B.map((b,i)=>{const o=isOpen(b),x=xOf(b),u=link(b);
    const name=u?`<a class="s" href="${esc(u)}" target="_blank" rel="noopener">${esc(b.slot)} ↗</a>`:`<span class="s">${esc(b.slot)}</span>`;
    return `<li class="${o?'open':''} ${i===nx?'next':''}"><span class="n">${i+1}</span>${name}<span>${esc(usd(b.bet))}</span><span class="x ${x>=100?'hit':''}">${o?esc(x!=null?x.toFixed(1)+'x':usd(b.payout)):(i===nx?'next':'·')}</span></li>`}).join('')
    :'<li class="empty" style="display:block">No bonuses yet</li>';
  // keep the next bonus in view
  const cur=el.slip.querySelector('li.next');
  if(cur&&el.slip.scrollHeight>el.slip.clientHeight)el.slip.scrollTop=Math.max(0,cur.offsetTop-el.slip.offsetTop-el.slip.clientHeight/3);
  el.picks.innerHTML=picks.length?'<strong>Friends suggest:</strong> '+picks.slice(0,4).map(s=>s.url
      ?`<a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.slot)} ↗ <em>· ${esc(s.name)}</em></a>`
      :`<span class="chip">${esc(s.slot)} <em>· ${esc(s.name)}</em></span>`).join('')+(picks.length>4?` <span style="color:#9fb0cc">+${picks.length-4} more</span>`:'')
    :'<span style="color:#9fb0cc">No suggestions waiting</span>';
}

/* turn a published hunt message into a hunt object (or null) */
function parse(d){
  if(!d||d.t!=='h'||!Array.isArray(d.b))return null;
  const n=v=>typeof v==='number'&&isFinite(v)?v:null;
  return {title:String(d.title||'').slice(0,40),start:n(d.start),
    bonuses:d.b.slice(0,300).map(a=>({slot:String(a[0]||'').slice(0,60),bet:+a[1]||0,payout:n(a[2]),slug:/^[a-z0-9-]{1,120}$/i.test(a[3]||'')?String(a[3]):'',bal:n(a[4])}))};
}
window.Board={esc,usd,calc,render,parse,isOpen};
})();
