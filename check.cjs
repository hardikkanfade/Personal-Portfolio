const fs=require('fs'),vm=require('vm'),assert=require('assert')
const src=['data','app'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8')).join('\n')
for(const path of fs.readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('index.html')&&!x.startsWith('demos'))){
 const dom={body:{},querySelector(k){return this[k]??={value:''}}},pathname='/'+path.replaceAll('\\','/').replace('index.html','')
 vm.runInNewContext(src,{location:{pathname},document:dom})
 if(/^\/projects\/[^/]+\/$/.test(pathname)){
  assert(dom.body.innerHTML.includes('Project overview'),pathname)
  assert.equal((dom.body.innerHTML.match(/<li>/g)||[]).length,3,pathname)
  assert(dom.body.innerHTML.includes('<figure>'))
  if(dom.body.innerHTML.includes('>Live demo</a>'))assert(dom.body.innerHTML.includes('-live.webp'))
  assert(!dom.body.innerHTML.includes('screenpair'))
 }
 assert(/<h1(?: |>)/.test(dom.body.innerHTML))
 for(let [,href] of dom.body.innerHTML.matchAll(/(?:href|src)="(\/[^"]*)"/g))assert(fs.existsSync('dist'+href.split('?')[0]),href)
 if(pathname=='/certificates/')assert.equal((dom.body.innerHTML.match(/class="thumb"/g)||[]).length,28)
 if(pathname=='/projects/'){dom.select.value='_live';dom.select.onchange();assert.equal((dom['.grid'].innerHTML.match(/class="card"/g)||[]).length,29);dom.select.value='';dom.input.value='DesignForge';dom.input.oninput();assert(dom['.grid'].innerHTML.includes('DesignForge'));dom.select.value='Cybersecurity';dom.select.onchange();assert(dom['.grid'].innerHTML.includes('No matches'))}
}
console.log('All routes and links passed')
