const fs=require('fs'),assert=require('node:assert/strict')
let seq=0,all=[],edge=0
class Node{
 constructor(type,attributes={}){
  Object.assign(this,{type,children:[],id:'T'+(++seq),name:'',rotation:0,layoutMode:'NONE',x:0,y:0,width:100,height:100,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'FIXED',paddingLeft:0,paddingTop:0,paddingBottom:0,paddingRight:0,layoutPositioning:'AUTO',visible:true,removed:false,fills:[],strokes:[],effects:[],constraints:{},componentPropertyReferences:{},componentProperties:{}},attributes)
  if(['TEXT','VECTOR','RECTANGLE'].includes(type))delete this.children
  all.push(this)
 }
 get layoutSizingHorizontal(){return this.lh}
 set layoutSizingHorizontal(z){if(z==='FILL')assert(this.parent&&['VERTICAL','HORIZONTAL'].includes(this.parent.layoutMode)&&this.layoutPositioning!=='ABSOLUTE',this.name);this.lh=z}
 get layoutSizingVertical(){return this.lv}
 set layoutSizingVertical(z){if(z==='FILL')assert(this.parent&&['VERTICAL','HORIZONTAL'].includes(this.parent.layoutMode)&&this.layoutPositioning!=='ABSOLUTE',this.name);this.lv=z}
 resize(w,h){for(const i of [w,h])assert(Number.isFinite(i)&&i>0&&i<20000,'bad size '+this.name)
   this.width=w;this.height=h;this.lh=this.lv='FIXED'
 }
 flatten(){return [this,...(this.children||[]).flatMap(k=>k.flatten())]}
 findAll(fn){return this.flatten().slice(1).filter(fn)}
 findOne(fn){return this.findAll(fn)[0]}
 findAllWithCriteria(query){return this.findAll(n=>query.types.includes(n.type))}
 detach(){if(this.parent){let p=this.parent;const i=p.children.indexOf(this);assert(i>=0);p.children.splice(i,1);if(p.type==='GROUP'&&!p.children.length)p.remove()}delete this.parent}
 insertChild(j,n){assert(!n.removed&&!this.removed);if(n.parent===this&&n===this.children[j])return;n.detach();this.children.splice(j,0,n);n.parent=this
 if(this.layoutMode==='NONE'){if(n.lh==='FILL')n.lh='FIXED';if(n.lv==='FILL')n.lv='FIXED'}}
 appendChild(n){this.insertChild(this.children.length,n)}
 remove(){this.detach();this.flatten().forEach(x=>x.removed=true)}
 clone(copy=true){const replica=new Node(this.type);for(const k of Object.keys(this))if(!['id','children','parent'].includes(k))replica[k]=structuredClone(this[k])
 if(this.children)for(const child of this.children){const c=child.clone(false);c.parent=replica;replica.children.push(c)}
 if(this.parent&&copy)this.parent.appendChild(replica);return replica}
 getRangeAllFontNames(){return [this.fontName]}
 addComponentProperty(k,type,value){const id=k+'#'+seq+':'+(++edge);this.componentProperties[id]={type,value};return id}
 createInstance(){assert.equal(this.type,'COMPONENT');const inst=this.clone(false);inst.type='INSTANCE';figma.currentPage.appendChild(inst);inst.master=this.id
 inst.setProperties(Object.fromEntries(Object.entries(this.componentProperties).map(([k,v])=>[k,v.value])))
 return inst}
 setProperties(props){for(const [id,value] of Object.entries(props)){
  assert(this.componentProperties[id],'missing key '+id);this.componentProperties[id].value=value
  const refs=this.findAll(n=>Object.values(n.componentPropertyReferences).includes(id));assert(refs.length===1)
  for(const n of refs)for(const [key,p] of Object.entries(n.componentPropertyReferences))if(p===id)n[key]=value
 }}
 async loadAsync(){}
}
function make(kind){const n=new Node(kind);figma.currentPage.appendChild(n);return n}
function environment(){
 all=[]
 global.figma={root:new Node('DOCUMENT'),viewport:{scrollAndZoomIntoView(list){assert(list.length>0)}},
 createComponent:()=>make('COMPONENT'),createFrame:()=>make('FRAME'),createText:()=>make('TEXT'),createRectangle:()=>make('RECTANGLE'),
 createNodeFromSvg(s){assert(!/undefined|NaN/.test(s));const node=make('FRAME');const dims=/width="([.\d]+)" height="([.\d]+)"/.exec(s)
 node.resize(+dims[1],+dims[2]);node.svg=s;return node},loadFontAsync:async f=>assert(f.family),setCurrentPageAsync:async page=>{figma.currentPage=page}}
 const page=new Node('PAGE',{name:'Проект',id:'0:1'}),draft=new Node('PAGE',{name:'Черновики',id:'585:901'})
 figma.root.appendChild(page);figma.root.appendChild(draft);figma.currentPage=page
 return {page,draft}
}
function add(parent,kind,id,name,w,h,x=0,y=0){const n=new Node(kind,{id,name,width:w,height:h,x,y});parent.appendChild(n);return n}
function v4(page){
 const sec=add(page,'SECTION','306:788','Интерфейс v4',6000,4000)
 const orig=add(sec,'FRAME','306:1913','Библиотека',402,874)
 const n=add(sec,'FRAME','741:469','Библиотека',402,874)
 const holder=add(n,'FRAME','741:471','Frame 50',370,580,16,164)
 const stack=add(holder,'FRAME','741:472','Frame 15',370,710)
 stack.layoutMode='VERTICAL'
 add(stack,'FRAME','741:473','нод',370,130)
 for(let i=0;i<4;i++)add(stack,'INSTANCE','741:'+String(557+i*30),'note',370,130)
 const top=add(n,'GROUP','741:496','верхний UI',255,46,130,87)
 const title=add(top,'TEXT','741:498','Библиотека',145,28);title.characters='Библиотека';title.fontName={family:'SF Pro',style:'Bold'}
 add(top,'GROUP','741:497','сортировка',46,46)
 add(n,'INSTANCE','741:505','Док',210,68,173,768)
 add(n,'INSTANCE','741:506','Профиль',46,46,17,87)
 add(n,'GROUP','741:681','Системные элементы iOS',134,847,134,13)
 return {n,orig,stack}
}
function output(n){
 const {parent,children,...rest}=n
 if(!n.visible)return null
 return {...rest,children:(children||[]).map(output).filter(Boolean)}
}
Node.prototype.setReactionsAsync=async function(r){this.reactions=structuredClone(r)}
Node.prototype.getMainComponentAsync=async function(){return all.find(n=>n.id===this.master)}
Node.prototype.exportAsync=async function(){return new Uint8Array([0x89,0x50,0x4e,0x47])}
Node.prototype.reactions=[]
Node.prototype.locked=false
Node.prototype.fontName={family:'Inter',style:'Regular'}
const {example}=require('./protocol.cjs')
const post=[]
const events={}
const start=()=>{
 const {page,draft}=environment()
 figma.root.name='con.text'
 page.selection=[];draft.selection=[]
 global.__html__=fs.readFileSync('Plugin/ui.html','utf8')
 figma.showUI=(html,opts)=>{assert(html.includes('Сохранить JSON'));assert.equal(opts.title,'Figma-AI-Bridge');assert(!html.includes('con.text'));assert.equal(require('../Plugin/manifest.json').name,opts.title)}
 figma.ui={postMessage(m){post.push(m)}}
 figma.on=(event,callback)=>{events[event]=callback}
 figma.commitUndo=()=>{}
 figma.viewport.center={x:200,y:400}
 figma.getNodeByIdAsync=async id=>figma.root.flatten().find(n=>n.id===id)
 figma.createEllipse=()=>make('ELLIPSE')
 figma.combineAsVariants=(parts,host)=>{
  const n=make('COMPONENT_SET');host.appendChild(n)
  for(const a of parts){assert.equal(a.type,'COMPONENT');n.appendChild(a)}
  return n
 }
 figma.closePlugin=s=>{}
 require('../Plugin/code.js')
 return {page,draft}
}
async function request(m,want){
 const pre=post.length
 await figma.ui.onmessage(m)
 const response=post.at(-1)
 if(pre===post.length||response.type!==want)throw Error('Expected '+want+' got '+JSON.stringify(response).slice(0,800))
 return response
}
const json=d=>({type:'preview',raw:JSON.stringify(d)})
const pack=commands=>json({format:'con.text/1',commands})
;(async()=>{
 const {page,draft}=start()
 const old=v4(page)
 const {text}=await request({type:'ready'},'example')
 assert.deepEqual(JSON.parse(text),example)
 const preview=await request(json(example),'preview')
 fs.writeFileSync('tests/rows.json',JSON.stringify(preview.rows))
 assert.equal(preview.rows.length,13)
 assert.equal(page.children.length,1)
 const r=await request({type:'apply'},'success')
 assert(r.message.includes('13'))
 assert.equal(page.children.length,2)
 const variant=page.children[1].children.find(n=>n.type==='COMPONENT_SET')
 assert.equal(variant.children.length,2)
 for(let i=0;i<2;i++){
  const a=variant.children[i].reactions[0].actions[0]
  assert.equal(a.destinationId,variant.children[1-i].id)
  assert.equal(a.transition.duration,.2)
  assert.equal(a.transition.type,'SMART_ANIMATE')
 }
 assert.equal(page.findAll(n=>n.master===variant.children[0].id).length,1)
 console.log('13 commands, variants, instance and Smart Animate passed.')
 page.selection=[old.n]
 const out=await request({type:'export',scope:'selection',hidden:false},'exported')
 const selection=JSON.parse(out.json)
 assert.equal(selection.pages[0].roots[0].id,'741:469')
 assert.equal(selection.commandGuide.format,example.format)
 assert.equal((await request({type:'png'},'image')).bytes.length,4)
 assert((await request({type:'export',scope:'page'},'exported')).count>out.count)
 assert.equal(JSON.parse((await request({type:'export',scope:'file'},'exported')).json).pages.length,2)
 const hidden=add(draft,'FRAME','98:1','hidden',90,90);hidden.visible=false
 assert.equal(JSON.parse((await request({type:'export',scope:'file'},'exported')).json).pages[1].roots.length,0)
 assert.equal(JSON.parse((await request({type:'export',scope:'file',hidden:true},'exported')).json).pages[1].roots.length,1)
 console.log('3 JSON scopes, visibility filter, PNG exchange passed.')
 const title=old.n.findOne(n=>n.id==='741:498')
 const edit=pack([{op:'set',target:'741:498',expect:{text:'Библиотека'},props:{text:'Все записи',fontSize:24,fill:'#161718'}}])
 await request(edit,'preview')
 title.characters='Изменилось'
 await request({type:'apply'},'error')
 assert.equal(title.characters,'Изменилось')
 title.characters='Библиотека'
 await request(edit,'preview')
 await request({type:'apply'},'success')
 assert.equal(title.characters,'Все записи')
 title.characters='Библиотека'
 await request(pack([{op:'set',target:'$selection',props:{visible:false}}]),'preview')
 page.selection=[old.orig]
 await request({type:'apply'},'error')
 assert(old.orig.visible&&old.n.visible)
 page.selection=[old.n]
 const bad=[
  pack([{op:'delete',target:'$selection'}]),pack([{op:'set',target:'something',props:{visible:false}}]),
  pack([{op:'create',key:'x',type:'TEXT',props:{widthMode:'FILL'}}]),
  pack([{op:'move',target:'741:469',parent:'741:471'}]),pack([{op:'create',type:'RECTANGLE',key:'r',props:{fill:'red'}}]),
  pack([{op:'set',target:'$selection',props:{script:'hello'}}]),
  pack([{op:'set',target:'$selection',props:{radius:3}},{op:'instance',source:'@notdeclared',key:'x'}]),
  pack([{op:'set',target:'$selection',props:{fill:'#fff'}}]),pack([{op:'set',target:'$selection',props:{width:-1}}]),
  pack([{op:'set',target:'$selection',props:{gap:10}}]),
  json({format:'con.text/snapshot-1'}),{type:'preview',raw:'code()'},
  pack([{op:'set',target:'98:1',props:{name:'not touched'}}]),
  json({...example,pageId:draft.id}),json({...example,document:'bad'})
 ]
 for(const cmd of bad)await request(cmd,'error')
 assert.equal(page.children.length,2)
 assert.equal(old.n.radius,undefined)
 old.n.locked=true
 await request(edit,'error')
 old.n.locked=false
 console.log('Stale changes, selection, locked ancestor and '+bad.length+' invalid batches blocked.')
 const changes=pack([
  {op:'create',key:'a',type:'FRAME',props:{width:180,height:240,layout:'VERTICAL',gap:12,pad:[8,8,8,8]}},
  {op:'clone',target:'741:498',key:'label',parent:'@a',props:{text:'Новый заголовок',widthMode:'FILL'}},
  {op:'create',key:'block',type:'RECTANGLE',props:{name:'Block',width:10,height:20}},
  {op:'move',target:'@block',parent:'@a',index:0},
  {op:'link',target:'@block',to:'741:469',action:'NAVIGATE',animation:'INSTANT'},
  {op:'link',target:'@label',to:'741:469',action:'OVERLAY'},
  {op:'link',target:'@a',action:'BACK'}
 ])
 await request(changes,'preview');await request({type:'apply'},'success')
 assert.equal(page.children[2].children[1].characters,'Новый заголовок')
 assert.equal(page.children[2].children[0].reactions[0].actions[0].navigation,'NAVIGATE')
 console.log('Clone, Auto Layout, move, back, overlay, navigation passed.')
 const names=require('../source/original.json').files
 names.forEach((s,i)=>add(i%3===0?page:draft,i===3?'GROUP':'FRAME','s'+i,s+' 1',402,874,i*490,39))
 const inventory=await request({type:'inventory'},'inventory')
 assert.equal(inventory.items.length,13)
 const done=await request({type:'migrate',selected:inventory.items.map(a=>a.id),complete:true},'success')
 assert.deepEqual(done.issues,[])
 const migrated=figma.root.findOne(n=>n.name==='Figma-AI-Bridge · Экран')
 assert(migrated)
 migrated.name='con.text · Экран'
 const list=await request({type:'inventory'},'inventory')
 assert.equal(list.items.filter(a=>a.done).length,13)
 assert.equal(list.add.length,0)
 assert.equal(old.orig.layoutMode,'NONE')
 assert.equal(old.n.layoutMode,'VERTICAL')
 assert.equal(figma.root.findAll(n=>n.name==='Figma-AI-Bridge · До Auto Layout').length,2)
 console.log('12 across two pages + library v4 migrated, archive, idempotency passed.')
 for(const name of ['card','spacing']){
  const content=JSON.parse(fs.readFileSync('examples/'+name+'.json'))
  await request(json(content),'preview')
  await request({type:'apply'},'success')
 }
 assert.equal(figma.currentPage.selection[0].itemSpacing,12)
 console.log('Both user sample files OK.')

 await figma.setCurrentPageAsync(page)
 const section=add(page,'SECTION','3:100','Imports',1100,1000,10000,0)
 const original=add(section,'FRAME','3:101','Library',400,800,20,20)
 const label=add(original,'TEXT','3:102','Heading',140,24,10,40)
 label.characters='Original'
 page.selection=[label]
 const before=output(section)
 const batch={type:'previewImport',raw:JSON.stringify({format:'con.text/1',title:'New palette',commands:[
   {op:'set',target:'3:102',props:{text:'New title'}},
   {op:'set',target:'$selection',props:{fill:'#151617'}},
   {op:'create',type:'FRAME',key:'detail',parent:'3:100',props:{x:20,y:20,width:400,height:800}},
   {op:'link',target:'3:102',to:'@detail'},
   {op:'create',type:'RECTANGLE',key:'rect',parent:'3:101',props:{width:90,height:10}}
 ]})}
 const size=page.children.length
 const summary=await request(batch,'preview')
 assert.deepEqual(summary.copies,['Library'])
 assert.equal(page.children.length,size)
 await request({type:'apply'},'error')
 await request(edit,'preview')
 await request({type:'applyImport'},'error')
 await request(batch,'preview')
 label.characters='Stale'
 await request({type:'applyImport'},'error')
 label.characters='Original'
 await request(batch,'preview')
 await request({type:'applyImport'},'success')
 const [copy,detail]=page.selection
 assert.equal(page.children.length,size+2)
 assert.equal(copy.name,'New palette')
 assert(copy.x>section.x+section.width&&detail.x>copy.x+copy.width)
 assert.equal(copy.children.length,2)
 assert.equal(copy.children[0].characters,'New title')
 assert.equal(copy.children[0].fills.length,1)
 assert.equal(copy.children[0].reactions[0].actions[0].destinationId,detail.id)
 assert.deepEqual(output(section),before)
 const failure={...pack([
   {op:'set',target:'3:102',props:{text:'Temporary'}},
   {op:'create',key:'tmp',type:'FRAME',props:{}},
   {op:'move',target:'3:102',parent:'@tmp',index:90}
 ]),type:'previewImport'}
 await request(failure,'preview')
 await request({type:'applyImport'},'error')
 assert.equal(page.children.length,size+2)
 assert.deepEqual(output(section),before)
 await request({...pack([{op:'create',type:'TEXT',key:'only',props:{text:'Alone'}}]),type:'previewImport'},'preview')
 await request({type:'applyImport'},'success')
 assert.equal(page.selection[0].type,'FRAME')
 assert.equal(page.selection[0].children[0].characters,'Alone')
 await request({...json(example),type:'previewImport'},'preview')
 await request({type:'applyImport'},'success')
 assert.equal(page.selection.length,1)
 assert.equal(page.selection[0].findAll(n=>n.type==='COMPONENT_SET').length,1)
 console.log('Import copies, aliases, links, mixed batches, stale and cross-mode guards, rollback, framed text and variants passed.')

 const other=new Node('PAGE',{name:'Компоненты',id:'5:100',selection:[]})
 figma.root.appendChild(other)
 const icon=add(other,'COMPONENT','5:101','Icon',24,24)
 const destination=add(other,'FRAME','5:102','Overview',200,300)
 await figma.setCurrentPageAsync(draft)
 const local=add(draft,'FRAME','5:103','Unchanged',420,600,8500,0)
 draft.selection=[local]
 const originalDraft=output(local)
 const multi={format:'con.text/1',document:'con.text',pageId:page.id,title:'Cross-page',commands:[
   {op:'set',target:label.id,props:{text:'Remote copy'}},
   {op:'create',key:'new',type:'FRAME',parent:section.id,props:{width:320,height:640}},
   {op:'instance',key:'icon',source:icon.id,parent:'@new'},
   {op:'clone',target:label.id,key:'subtitle',parent:'@new'},
   {op:'link',target:'@new',to:destination.id},
   {op:'set',target:'$selection',props:{opacity:0.5}}
 ]}
 const cross=data=>({...json(data),type:'previewImport'})
 const counts=()=>[page.children.length,other.children.length,draft.children.length]
 const initial=counts()
 await request(json(multi),'error')
 await request(pack([multi.commands[0]]),'error')
 await request(cross({...multi,document:'another file'}),'error')
 await request(cross({...multi,commands:[{op:'set',target:'99:9911',props:{name:'unknown'}}]}),'error')
 await request(cross(multi),'preview')
 await figma.setCurrentPageAsync(page)
 await request({type:'applyImport'},'error')
 await figma.setCurrentPageAsync(draft)
 assert.deepEqual(counts(),initial)
 const info=await request(cross(multi),'preview')
 assert.deepEqual(info.sourcePages,[page.name,other.name,draft.name])
 assert.equal(info.page,draft.name)
 assert.equal(figma.currentPage,draft)
 assert.deepEqual(counts(),initial)
 await request({type:'applyImport'},'success')
 assert.equal(figma.currentPage,draft)
 assert.deepEqual(counts(),[initial[0],initial[1],initial[2]+4])
 assert.deepEqual(output(section),before)
 assert.deepEqual(output(local),originalDraft)
 assert.equal(draft.selection.length,4)
 assert(draft.selection.every(n=>n.parent===draft&&n.x>local.x+local.width))
 const created=draft.selection.find(n=>n.name==='new')
 assert.equal(created.children[0].master,icon.id)
 assert.equal(created.children[1].characters,'Remote copy')
 const linked=draft.selection.find(n=>n.name.startsWith('Overview'))
 assert.equal(created.reactions[0].actions[0].destinationId,linked.id)
 assert(draft.selection.some(n=>n.opacity===0.5))
 const implicit=cross({format:multi.format,commands:[multi.commands[0]]})
 await request(implicit,'preview')
 await request({type:'applyImport'},'success')
 assert.equal(draft.selection[0].children[0].characters,'Remote copy')
 assert.deepEqual(output(section),before)
 console.log('Cross-page sources, selection, links, missing IDs, edit restrictions and destination changes passed.')

})().catch(err=>{console.error(err);process.exitCode=1})
