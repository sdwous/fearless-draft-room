'use strict';
/* Fearless Draft Room core — testable in Node, UI in browser.
   Sample champion attributes are illustrative staff-editable data, not GRID data. */
const POOL=[
 ['Aatrox','Top','AD',3,2,2,3],['Renekton','Top','AD',4,1,3,2],['Kennen','Top','AP',5,2,4,3],
 ['Sejuani','Jungle','AP',5,4,2,3],['Lee Sin','Jungle','AD',4,3,2,2],['Kindred','Jungle','AD',2,3,3,5],
 ['Ahri','Mid','AP',3,2,4,3],['Orianna','Mid','AP',4,3,5,4],['Yasuo','Mid','AD',2,1,4,4],
 ['Jinx','ADC','AD',1,1,4,5],['Ashe','ADC','AD',4,2,3,3],['KaiSa','ADC','Hybrid',2,1,3,4],
 ['Thresh','Support','AP',4,5,1,2],['Lulu','Support','AP',1,5,2,3],['Nautilus','Support','AP',5,3,1,2],
 ['Camille','Top','AD',3,1,2,4],['Vi','Jungle','AD',5,2,2,3],['Azir','Mid','AP',3,3,5,5],
 ['Varus','ADC','Hybrid',4,1,4,3],['Rakan','Support','AP',5,4,1,3]
].map(([name,role,dmg,engage,peel,wave,scale])=>({name,role,dmg,engage,peel,wave,scale}));
function scoreComp(picks){ // explainable 0-100
  if(!picks.length)return{score:0,reasons:[]};
  const sum=k=>picks.reduce((a,p)=>a+p[k],0),n=picks.length;
  const dmg=new Set(picks.map(p=>p.dmg));
  const parts=[['Engage',sum('engage')/(5*n)*25],['Peel',sum('peel')/(5*n)*20],
    ['Waveclear',sum('wave')/(5*n)*20],['Scaling',sum('scale')/(5*n)*20],
    ['Damage mix',dmg.size>=2?15:5]];
  return {score:Math.round(parts.reduce((a,p)=>a+p[1],0)),
    reasons:parts.map(([k,v])=>`${k} ${v.toFixed(0)} pts`)};
}
function macroPlan(blue,red){
  const b=scoreComp(blue),r=scoreComp(red);
  const bScale=blue.reduce((a,p)=>a+p.scale,0),rScale=red.reduce((a,p)=>a+p.scale,0);
  const bEng=blue.reduce((a,p)=>a+p.engage,0),rEng=red.reduce((a,p)=>a+p.engage,0);
  return {early:bEng>=rEng?'Blue: invade / first drake fight — engage advantage.':'Blue: concede first drake, trade Herald side, avoid river skirmish.',
    mid:'Play through the side lane with waveclear priority; set vision 60s before objective spawn.',
    late:bScale>=rScale?'Blue out-scales: stall, protect carries, fight only on objective timers.':'Blue is on a clock: force Baron dances before 30:00 or lose the scaling race.',
    verdict:`Composition edge: ${b.score===r.score?'even':(b.score>r.score?'Blue':'Red')} (${b.score} vs ${r.score}).`};
}
class Series{constructor(){this.games=[[],[],[],[],[]];} // per game: [{side,name}]
  lockedBefore(game){return new Set(this.games.slice(0,game).flat().map(p=>p.name));}
  pick(game,side,name){if(this.lockedBefore(game).has(name))
      throw new Error(name+' is fearless-locked from an earlier game');
    if(this.games[game].some(p=>p.name===name))throw new Error(name+' already picked this game');
    if(this.games[game].filter(p=>p.side===side).length>=5)throw new Error(side+' already has 5 picks');
    this.games[game].push({side,name});return this.picks(game,side);}
  picks(game,side){return this.games[game].filter(p=>p.side===side)
    .map(p=>POOL.find(c=>c.name===p.name));}
  coachSheet(game){const b=this.picks(game,'blue'),r=this.picks(game,'red'),m=macroPlan(b,r);
    return `# Coach sheet — Game ${game+1}\nBlue: ${b.map(p=>p.name).join(', ')} (${scoreComp(b).score})\nRed: ${r.map(p=>p.name).join(', ')} (${scoreComp(r).score})\nEarly: ${m.early}\nMid: ${m.mid}\nLate: ${m.late}\n${m.verdict}\nLocked next game: ${[...this.lockedBefore(game+1)].join(', ')||'—'}`;}}
if(typeof module!=='undefined')module.exports={POOL,scoreComp,macroPlan,Series};
if(typeof document!=='undefined'){
  const $=id=>document.getElementById(id);let series=new Series(),turn='blue';
  for(let i=0;i<5;i++)$('game').add(new Option('Game '+(i+1),i));
  function render(){const g=+$('game').value,locked=series.lockedBefore(g);
    const cur=new Set(series.games[g].map(p=>p.name));
    $('pool').innerHTML=POOL.map(c=>`<span class="champ ${locked.has(c.name)||cur.has(c.name)?'used':''}" data-n="${c.name}" title="${c.role} · ${c.dmg}">${c.name} <small>${c.role}</small></span>`).join('');
    document.querySelectorAll('.champ').forEach(el=>el.onclick=()=>{try{
      series.pick(g,turn,el.dataset.n);turn=turn==='blue'?'red':'blue';render();}
      catch(e){alert(e.message);}});
    for(const side of['blue','red']){const p=series.picks(g,side),s=scoreComp(p);
      $(side).innerHTML=p.map(c=>`<span class="champ">${c.name}</span>`).join('')||'<span class="sub">No picks yet</span>';
      $(side+'score').textContent=p.length?s.score+' / 100':'—';
      $(side+'why').textContent=s.reasons.join(' · ');}
    const b=series.picks(g,'blue'),r=series.picks(g,'red');
    if(b.length>=3&&r.length>=3){const m=macroPlan(b,r);
      $('macro').innerHTML=`<p><b>Early:</b> ${m.early}</p><p><b>Mid:</b> ${m.mid}</p><p><b>Late:</b> ${m.late}</p><p class="ok">${m.verdict}</p>`;}
    $('ledger').innerHTML='<table><tr><th>Game</th><th>Blue</th><th>Red</th></tr>'
      +series.games.map((gm,i)=>`<tr><td>${i+1}</td><td>${gm.filter(p=>p.side==='blue').map(p=>p.name).join(', ')||'—'}</td><td>${gm.filter(p=>p.side==='red').map(p=>p.name).join(', ')||'—'}</td></tr>`).join('')+'</table>'
      +`<p class="sub">On turn: <b>${turn}</b></p>`;}
  $('game').onchange=()=>{turn='blue';render();};
  $('reset').onclick=()=>{series=new Series();turn='blue';render();};
  $('auto').onclick=()=>{const g=+$('game').value,locked=series.lockedBefore(g);
    const avail=POOL.filter(c=>!locked.has(c.name)&&!series.games[g].some(p=>p.name===c.name))
      .sort((a,b)=>(b.engage+b.peel+b.wave+b.scale)-(a.engage+a.peel+a.wave+a.scale));
    for(const c of avail){if(series.picks(g,'blue').length>=5&&series.picks(g,'red').length>=5)break;
      const side=series.picks(g,'blue').length<=series.picks(g,'red').length?'blue':'red';
      if(series.picks(g,side).length<5)series.pick(g,side,c.name);}render();};
  $('export').onclick=()=>{const blob=new Blob([series.coachSheet(+$('game').value)],{type:'text/markdown'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='coach-sheet.md';a.click();};
  render();}
