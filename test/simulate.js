// Plays hundreds of bot-only rounds and checks the rules engine. Run: node test/simulate.js
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const UC=new Function(html.match(/<script>\s*(\/\* ===== Motor[\s\S]*?)<\/script>/)[1]+';return UC')();
console.log(Object.keys(UC.MODES).map(m=>m+':'+UC.deckCodes(m,UC.MODES[m].rules).length).join(' '),'dark',UC.darkCodes(112).length);
let bad=0;
function run(mode,n,rules,N){
  let turns=[],stuck=0,champ=0,kos=0;
  for(let k=0;k<N;k++){
    const g=UC.create(mode,rules,Array.from({length:n},(_,i)=>'P'+i));let t=0;
    const total=g.cards.length;
    while(g.phase!=='over'&&t<6000){t++;
      const i=g.turn;
      if(g.vuln.length&&Math.random()<.4){const by=g.players.findIndex((p,j)=>!p.out&&g.vuln[0]!==j);UC.act(g,by,{t:'catch',q:g.vuln[0]})}
      else if(g.vuln.length&&Math.random()<.5)UC.act(g,g.vuln[0],{t:'call'});
      if(g.phase==='over')break;
      const j=g.turn;
      if(g.rules.jump)g.players.forEach((p,q)=>p.hand.slice().forEach(id=>{if(q!==g.turn&&Math.random()<.5&&g.phase==='play')UC.act(g,q,{t:'play',id})}));
      if(g.phase==='over')break;
      const a=UC.bot(g,g.turn);
      const before=JSON.stringify([g.turn,g.phase]);
      if(!UC.act(g,g.turn,a)){console.log('REFUSED',mode,n,JSON.stringify(rules),g.phase,a,before);bad++;break}
      const c=g.players.reduce((s,p)=>s+p.hand.length,0)+g.deck.length+g.disc.length+g.aside.length;
      if(c!==total){console.log('LEAK',mode,c,total);bad++;break}
      const all=[].concat(g.deck,g.disc,g.aside,...g.players.map(p=>p.hand));if(new Set(all).size!==total){console.log('DUP');bad++;break}
      if(g.phase!=='over'&&g.players[g.turn].out){console.log('TURN OUT',mode);bad++;break}
      for(let q=0;q<n;q++){const v=UC.view(g,q);if(v.ev.some(e=>e.p!==q&&e.ids&&e.k!=='dump')){console.log('SEGREDO');bad++}}
    }
    if(g.phase==='over'){UC.start(g);if(g.phase==='over'||!g.players.every(p=>p.hand.length>=g.rules.hand)){console.log('SEGUNDA RODADA RUIM',mode,g.phase);bad++}}if(t>=6000)stuck++;turns.push(t);kos+=g.kos;
  }
  turns.sort((a,b)=>a-b);
  console.log(mode.padEnd(8),'n='+n,JSON.stringify(rules||{}),'mediana',turns[N>>1],'max',turns[N-1],'travou',stuck,'KO/partida',(kos/N).toFixed(1));
  if(stuck)bad++;
}
for(const m in UC.MODES)for(const n of [2,3,4,8,13,24])run(m,n,{},n>8?25:40);
for(const m in UC.MODES)for(const st of ['off','same','geq','any'])run(m,4,{stack:st,jump:true,seven:true,until:true,swapW:true,shufW:true,mercy:25,challenge:true},30);
run('classic',2,{until:true,must:true,free:false},100);
console.log('PROBLEMAS',bad);
process.exit(bad?1:0);
