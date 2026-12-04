const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const core = js.slice(0,js.indexOf('const $='));
const ctx = vm.createContext({});
vm.runInContext(core,ctx);
test('embedded application parses',()=>assert.doesNotThrow(()=>new vm.Script(js)));
test('A4 300 DPI',()=>{assert.equal(ctx.pixels(210,300),2480);assert.equal(ctx.pixels(297,300),3508)});
test('XML escaping',()=>assert.equal(ctx.esc('<&"\''),'&lt;&amp;&quot;&apos;'));
test('one raised cell dimensions and closed edges',()=>{
 const stl=ctx.mesh([1],1,50,40,2,1);
 const vertices=[...stl.matchAll(/vertex (.+)/g)].map(m=>m[1]);
 assert.equal(Math.max(...vertices.map(v=>Number(v.split(' ')[2]))),3);
 assert.ok(vertices.includes('50 40 3'));
 const edges=new Map();
 for(let i=0;i<vertices.length;i+=3)for(let j=0;j<3;j++){const key=[vertices[i+j],vertices[i+(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1)}
 assert.ok([...edges.values()].every(n=>n===2));
});
test('templates include physical print and code',()=>{for(const id of ['card','a4','a5','shirt','badge','3d','form','statement','custom'])assert.ok(js.includes('["'+id+'",'));assert.ok(js.includes('Data URI'))});
