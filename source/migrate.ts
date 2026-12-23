import {names, files, marker} from './spec'
import {renderer,frame,preload,PAINT} from './render'
type Target = FrameNode|GroupNode
type Entry={page:PageNode,node:Target,index:number,done:boolean}
const archiveName='Figma-AI-Bridge · До Auto Layout'
const stageName='Figma-AI-Bridge · Подготовка макетов'
const kitName='Figma-AI-Bridge · Компоненты Auto Layout'
const shelf='Figma-AI-Bridge · Макеты Auto Layout'
const libraryMarker='Библиотека · Auto Layout'
const isScreen=(name:string)=>name===marker||name==='con.text · Экран'
const skipNames=new Set([archiveName,stageName,kitName,...[archiveName,stageName,kitName].map(s=>s.replace('Figma-AI-Bridge · ','con.text · '))])
function norm(s:string){return s.toLowerCase().trim().replace(/\.svg(\s+\d+)?$/i,'').replace(/\s+(?:\(\d+\)|\d+)$/,'').replace(/\s+/g,' ')}
const lookup=new Map<string,number>()
names.forEach((s,i)=>[s,files[i]].forEach(key=>lookup.set(norm(key),i+1)))
export function projectParts(n:FrameNode){
 if(n.id!=='741:469'||n.name!=='Библиотека'||!n.parent)return
 const direct=(id:string)=>n.children.find(x=>x.id===id)
 const top=direct('741:496'),profile=direct('741:506'),dock=direct('741:505')
 const pane=n.children.find(x=>x.type==='FRAME'&&x.children.some(b=>b.type==='FRAME'&&b.children.some(c=>c.id==='741:473')))
 if(top?.type!=='GROUP'||dock?.type!=='INSTANCE'||profile?.type!=='INSTANCE'||pane?.type!=='FRAME')return
 const title=top.children.find(x=>x.type==='TEXT'&&x.characters==='Библиотека')
 const sort=top.children.find(x=>x.id==='741:497')
 const list=pane.children.find(b=>b.type==='FRAME'&&b.children.some(c=>c.id==='741:473'))
 if(title?.type!=='TEXT'||sort?.type!=='GROUP'||list?.type!=='FRAME'||list.layoutMode!=='VERTICAL'||pane.children.length!==1||top.children.length!==2)return
 return {top,profile,dock,pane,title,sort,list}
}
export async function scan(){
 const all:Entry[]=[],skipped:string[]=[],loaded:PageNode[]=[]
 const pages=figma.root.children.slice()
 for(const page of pages){
   if(page.isPageDivider)continue
   await page.loadAsync()
   loaded.push(page)
   function walk(c:PageNode|SectionNode|FrameNode|GroupNode){
    for(const n of c.children){
     if(!n.visible||skipNames.has(n.name))continue
     if(n.type==='SECTION'){walk(n);continue}
     if(n.type!=='FRAME'&&n.type!=='GROUP')continue
     if(n.id==='741:469'&&n.type==='FRAME'&&n.name==='Библиотека'){
       const done=n.children.some(x=>x.name===libraryMarker)
       if(done||projectParts(n))all.push({page,node:n,index:13,done})
       else skipped.push('Библиотека v4 — изменилась структура слоёв')
       continue
     }
     const index=lookup.get(norm(n.name))
     if(index){
       const done=n.children.some(x=>isScreen(x.name)&&x.type==='FRAME')
       const matches=Math.abs(n.width-402)<2&&Math.abs(n.height-874)<2&&Math.abs(n.rotation)<.01
       if(done||matches)all.push({page,node:n,index,done})
       else skipped.push(n.name+' — изменён размер или поворот')
       continue
     }
     walk(n)
    }
   }
   walk(page)
 }
 return {all,skipped,loaded}
}
type Inventory=Awaited<ReturnType<typeof scan>>
function rightOf(page:PageNode){
 return Math.max(0,...page.children.filter(n=>n.visible).map(n=>n.x+n.width))+160
}
function pageOrigin(page:PageNode){
 const upper=page.children.filter(n=>n.visible).map(n=>n.y)
 return {x:upper.length?rightOf(page):96,y:upper.length?Math.min(...upper):96}
}
function adopt(s:SceneNode,dest:FrameNode){
 dest.appendChild(s)
 if('layoutPositioning'in s)s.layoutPositioning='AUTO'
}
function upgradeLibrary(n:FrameNode){
 const p=projectParts(n)
 if(!p)throw Error('Изменилась структура Библиотеки v4')
 const {pane,profile,dock,sort,title,list,top}=p
 const side=profile.x
 const bounds={width:n.width,height:n.height}
 const rowY=profile.y,rowH=Math.max(profile.height,sort.height),edge=n.width-dock.width-dock.x
 const middleGap=pane.y-(rowY+rowH),dockGap=dock.y-pane.y-pane.height
 const foot=bounds.height-dock.y-dock.height
 const left=pane.x,right=n.width-pane.width-left
 const rest=n.children.filter(x=>x!==pane&&x!==profile&&x!==top&&x!==dock).map(node=>({node,x:node.x,y:node.y}))
 if([side,rowY,middleGap,dockGap,foot,left,right,edge].some(x=>x<0))throw Error('Изменились отступы библиотеки')
 // Сохраняем существующие экземпляры, их ID, переходы и варианты свайпа.
 const content=frame(libraryMarker,n.width,n.height)
 const head=frame('Шапка',n.width,rowH,'H')
 content.appendChild(head);head.layoutSizingHorizontal='FILL'
 head.paddingLeft=head.paddingRight=side;head.counterAxisAlignItems='CENTER';head.itemSpacing=6
 adopt(profile,head);adopt(title,head);adopt(sort,head)
 title.textAutoResize='HEIGHT';title.resize(Math.max(10,n.width-2*side-profile.width-sort.width-12),title.height)
 title.layoutSizingHorizontal='FILL';title.textAlignHorizontal='CENTER';title.textTruncation='ENDING';title.maxLines=1
 const center=frame('Область записей',n.width,pane.height+middleGap+dockGap)
 content.appendChild(center);center.layoutSizingHorizontal='FILL';center.layoutSizingVertical='FILL'
 center.paddingTop=middleGap;center.paddingBottom=dockGap;center.paddingLeft=left;center.paddingRight=right
 const pw=pane.width,ph=pane.height
 adopt(pane,center);pane.name='Прокрутка'
 pane.layoutMode='VERTICAL';pane.resize(pw,ph)
 pane.paddingLeft=pane.paddingTop=pane.paddingRight=pane.paddingBottom=0
 pane.primaryAxisAlignItems='MIN';pane.counterAxisAlignItems='MIN';pane.itemSpacing=0
 pane.layoutSizingHorizontal='FILL';pane.layoutSizingVertical='FILL';pane.clipsContent=true;pane.overflowDirection='VERTICAL'
 list.name='Список записей';list.layoutSizingHorizontal='FILL';list.layoutSizingVertical='HUG'
 const bottom=frame('Нижняя навигация',n.width,dock.height,'H')
 content.appendChild(bottom);bottom.layoutSizingHorizontal='FILL'
 bottom.primaryAxisAlignItems='MAX';bottom.counterAxisAlignItems='CENTER';bottom.paddingRight=edge
 adopt(dock,bottom)
 content.paddingTop=rowY;content.paddingBottom=foot
 n.layoutMode='VERTICAL';n.resize(bounds.width,bounds.height)
 n.layoutSizingHorizontal='FIXED';n.layoutSizingVertical='FIXED'
 n.paddingLeft=n.paddingRight=n.paddingTop=n.paddingBottom=n.itemSpacing=0
 n.primaryAxisAlignItems='MIN';n.counterAxisAlignItems='MIN'
 // Маски и системные значки не входят в поток списка.
 for(const {node,x,y} of rest){
  if(!('layoutPositioning'in node))continue
  node.layoutPositioning='ABSOLUTE';node.x=x;node.y=y
  if('constraints'in node)node.constraints={horizontal:'STRETCH',vertical:y>400?'MAX':'MIN'}
 }
 const system=n.children.findIndex(x=>x.id==='741:681')
 n.insertChild(system<0?n.children.length:system,content);content.layoutSizingHorizontal='FILL';content.layoutSizingVertical='FILL'
 if(!top.removed&&top.children.length===0)top.remove()
 if(!list.children.length||list.width<350||pane.height<550)throw Error('Проверь отступы в «Библиотеке»')
}
function newDeck(page:PageNode,width:number,height:number,name:string){
 const where=pageOrigin(page),n=frame(name,width,height)
 page.appendChild(n);n.x=where.x;n.y=where.y
 n.itemSpacing=64;n.layoutSizingVertical='HUG';n.layoutSizingHorizontal='HUG'
 return n
}
function moveInto(n:FrameNode,src:FrameNode){
 const designRoot=src.children[0]
 if(!designRoot||designRoot.type!=='FRAME'||designRoot.name!==marker)throw Error('Нет готового макета')
 const pw=n.width,ph=n.height
 const oldH=n.layoutSizingHorizontal,oldV=n.layoutSizingVertical
 // The archive copy has already been created. Keep the screen ID and root interactions.
 for(const child of n.children.slice())child.remove()
 n.layoutMode='VERTICAL';n.resize(pw,ph)
 n.layoutSizingHorizontal=oldH==='FILL'?'FILL':'FIXED'
 n.layoutSizingVertical=oldV==='FILL'?'FILL':'FIXED'
 n.itemSpacing=n.paddingTop=n.paddingBottom=n.paddingLeft=n.paddingRight=0
 n.primaryAxisAlignItems='MIN';n.counterAxisAlignItems='MIN'
 n.clipsContent=true;n.fills=[PAINT('#FFFFFF')]
 n.appendChild(designRoot);designRoot.layoutSizingHorizontal='FILL';designRoot.layoutSizingVertical='FILL'
 src.remove()
}
function restore(n:FrameNode,backup:FrameNode){
 // Never remove the backup. Restore the rendering if an API call unexpectedly fails.
 for(const child of n.children.slice())child.remove()
 n.layoutMode='NONE';n.resize(backup.width,backup.height);n.fills=backup.fills as Paint[]
 n.clipsContent=backup.clipsContent
 for(const c of backup.children){const copy=c.clone();n.appendChild(copy);copy.x=c.x;copy.y=c.y}
}
export function defaultPage(inventory:Inventory){
 return inventory.loaded.find(p=>p.id==='585:901'&&p.name==='Черновики')||inventory.all.find(e=>e.index<=12)?.page||figma.currentPage
}
export function missing(inventory:Inventory){
 return names.map((_,i)=>i+1).filter(i=>!inventory.all.some(e=>e.index===i))
}
export async function execute(inventory:Inventory,selected:Set<string>,complete:boolean){
 const entries=inventory.all.filter(e=>!e.done&&selected.has(e.node.id))
 const add=complete?missing(inventory):[]
 if(!entries.length&&!add.length)return {edited:0,added:0,issues:[],targets:[]}
 const issues:string[]=[],archive=new Map<PageNode,FrameNode>()
 const destination=defaultPage(inventory)
 const targets:{node:Target,page:PageNode}[]=[]
 const updates=entries.filter(e=>e.index<13)
 const built=new Map<Entry,FrameNode>()
 await preload([])
 const unavailable=new Set<string>()
 for(const e of entries){
  try{await preload([e.node])}
  catch(_err){unavailable.add(e.node.id);issues.push(e.node.name+' — недоступен один из шрифтов исходника. Экран пропущен.')}
 }
 let kit:FrameNode|undefined,stage:FrameNode|undefined
 const additions:FrameNode[]=[]
 if(updates.length||add.length){
  // Build first. An early failure must leave the previous version untouched.
  try{
   stage=frame(stageName,402,874);destination.appendChild(stage);stage.visible=false
   stage.layoutSizingVertical='HUG'
   kit=newDeck(destination,370,100,kitName)
   kit.fills=[PAINT('#ECEEEF')];kit.paddingTop=kit.paddingBottom=kit.paddingLeft=kit.paddingRight=32
   kit.itemSpacing=20;kit.cornerRadius=24
   const factory=renderer(kit)
   for(const e of updates)if(!unavailable.has(e.node.id))built.set(e,factory.build(stage,e.index))
   for(const i of add)additions.push(factory.build(stage,i))
  }catch(err){
   if(stage&&!stage.removed)stage.remove()
   if(kit&&!kit.removed)kit.remove()
   throw err
  }
 }
 function backup(e:Entry){
   let a=archive.get(e.page)
   if(!a){
    a=newDeck(e.page,402,874,archiveName)
    a.visible=false;a.itemSpacing=24
    archive.set(e.page,a)
   }
   const copy=e.node.clone()
   a.appendChild(copy)
   copy.layoutPositioning='AUTO'
   copy.layoutSizingHorizontal='FIXED';copy.layoutSizingVertical='FIXED'
   copy.name=e.node.name
   return copy
 }
 for(const e of entries){
  if(unavailable.has(e.node.id))continue
  let b:Target|undefined
  let started=false
  const n=e.node
  try{
   if(n.removed||!n.parent||n.children.some(c=>isScreen(c.name)))throw Error('Уже изменён')
   const ready=built.get(e)
   if(!ready&&e.index!==13)throw Error('Нет макета')
   if(e.index===13&&n.type==='FRAME'&&!projectParts(n))throw Error('Изменилась структура')
   b=backup(e)
   if(n.type==='FRAME'){
    started=true
    if(e.index===13)upgradeLibrary(n)
    else moveInto(n,ready!)
    targets.push({page:e.page,node:n})
   }else if(ready){
    // Imported SVG groups have no layoutMode. Keep the original hidden in the archive.
    const host=n.parent,at=host.children.indexOf(n),x=n.x,y=n.y
    const auto=host.type==='FRAME'&&host.layoutMode!=='NONE'&&n.layoutPositioning!=='ABSOLUTE'
    if(at<0)throw Error('Не найдена группа')
    ready.name=n.name;host.insertChild(at,ready)
    if(!auto){if(host.type==='FRAME'&&host.layoutMode!=='NONE')ready.layoutPositioning='ABSOLUTE';ready.x=x;ready.y=y}
    n.remove()
    targets.push({page:e.page,node:ready})
   }
  }catch(err){
   if(started&&b?.type==='FRAME'&&n.type==='FRAME'&&!n.removed)restore(n,b)
   issues.push(n.name+' — '+String(err))
  }
 }
 const edited=targets.length
 if(additions.length){
  const grid=newDeck(destination,402,874,shelf)
  let row:FrameNode|null=null
  additions.forEach((root,j)=>{
    if(j%3===0||!row){
     row=frame('Ряд '+(1+Math.floor(j/3)),402,874,'H');grid.appendChild(row);row.layoutSizingHorizontal='HUG';row.itemSpacing=72
    }
    row.appendChild(root);targets.push({page:destination,node:root})
  })
 }
 if(stage&&!stage.removed)stage.remove()
 if(!targets.length&&kit&&!kit.removed)kit.remove()
 const first=targets.find(q=>q.page===figma.currentPage)||targets[0]
 if(first){
  try{
   if(first.page!==figma.currentPage)await figma.setCurrentPageAsync(first.page)
   const focus=targets.filter(t=>t.page===first.page).map(t=>t.node)
   figma.currentPage.selection=focus
   figma.viewport.scrollAndZoomIntoView(focus)
  }catch(_err){issues.push('Изменения внесены. Не удалось выделить экраны автоматически.')}
 }
 return {edited,added:additions.length,issues,targets}
}
