const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const snapshot=JSON.parse(fs.readFileSync(path.join(root,'src/data/snapshot.json'),'utf8'));
(async()=>{
  const context=vm.createContext({Date,Number,Set,console});
  const source=new vm.SourceTextModule(fs.readFileSync(path.join(root,'src/services/catalog.js'),'utf8'),{context});
  const data=new vm.SyntheticModule(['default'],function(){this.setExport('default',snapshot);},{context});
  await source.link(specifier=>{assert.equal(specifier,'../data/snapshot.json');return data;});
  await source.evaluate();
  const c=source.namespace;
  assert.equal(c.activeSeason,'21. Sezon');
  assert.equal(c.matches.length,71);
  assert.equal(c.playerList(c.activeSeason).length,26);
  assert.equal(c.teams.length,12);
  assert.equal(c.news.length,8);
  assert.equal(c.forSeason(c.activeSeason).filter(c.isPlayed).length,6);
  for(const m of c.matches.filter(m=>m.status==='planning')){assert(!c.isPlayed(m));assert.equal(c.form(m),null);}
  assert.equal(c.matchState({status:'planning',date:'2000-01-01 18:00:00',homeScore:5,awayScore:0}),'review');
  assert.equal(c.matchState({status:'planning',date:'2099-01-01 18:00:00',homeScore:null,awayScore:null}),'upcoming');
  assert.equal(c.stat(null),'—');assert.equal(c.stat(0),'0');
  assert.equal(c.form({status:'played',home:c.CLUB,away:'TEST',homeScore:4,awayScore:2}),'G');
  assert.equal(c.form({status:'played',home:'TEST',away:c.CLUB,homeScore:2,awayScore:4}),'G');
  const sorted=c.topPlayers(c.activeSeason,'goals');
  assert(sorted.every((v,i)=>v.goals!==null&&(i===0||sorted[i-1].goals>=v.goals)));
  for(const m of snapshot.matches)assert.equal(c.getMatch(m.id).id,m.id);
  for(const p of c.players)assert.equal(c.getPlayer(p.id,p.season).id,p.id);
  const modules=[];
  function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())walk(p);else if(p.endsWith('.js'))modules.push(p);}}
  walk(path.join(root,'src'));modules.push(path.join(root,'App.js'));
  for(const file of modules){const code=fs.readFileSync(file,'utf8');for(const match of code.matchAll(/(?:from\s*|require\()(["'])(\.[^"']+)\1/g)){const p=path.resolve(path.dirname(file),match[2]);assert([p,p+'.js',p+'.json',path.join(p,'index.js')].some(x=>fs.existsSync(x)),file+' -> '+match[2]);}}
  const sensitiveKeys=['password','email','ip_address','session_id','birth_date','phone','username'];
  for(const k of sensitiveKeys)assert(!new RegExp('"'+k+'"\\s*:').test(JSON.stringify(snapshot)),'Sensitive key: '+k);
  console.log('PASS: snapshot counts, active season, status handling, form, nulls, rankings, lookup IDs, local imports and sensitive field exclusion.');
})().catch(e=>{console.error(e);process.exit(1);});
