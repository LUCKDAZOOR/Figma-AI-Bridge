import type {Preview} from './engine'
import {pageFor} from './export'

// Each edit needs one copy of the containing screen, even for many target IDs.
// Clone and component sources are read-only. Remote prototype destinations need local copies.
export function importSources(view:Preview){
 const roots=new Map<string,SceneNode>()
 function include(key:string){
  const node=view.ids.get(key)
  if(!node||node.type==='PAGE')return
  let root:SceneNode=node
  while(root.parent&&root.parent.type!=='SECTION'&&root.parent.type!=='PAGE'&&root.parent.type!=='DOCUMENT'){
   root=root.parent
  }
  if(root.type==='SECTION'||!('clone'in root))throw Error('Для импорта выбери экран внутри секции.')
  roots.set(root.id,root)
 }
 for(const cmd of view.commands){
  if(['set','move','link'].includes(cmd.op))include(cmd.target)
  if(cmd.op==='link'&&cmd.to){
   const target=view.ids.get(cmd.to)
   if(target&&pageFor(target)?.id!==view.page.id)include(cmd.to)
  }
  if(cmd.parent&&cmd.parent!=='$page')include(cmd.parent)
 }
 return Array.from(roots.values())
}

export function copyScreens(view:Preview,ids:Preview['ids'],made:SceneNode[]){
 const copies=new Map<string,SceneNode>()
 const needed=new Set(Array.from(ids.values(),n=>n.id))
 function pair(source:SceneNode,copy:SceneNode){
  if(source.type!==copy.type)throw Error('Не удалось сопоставить слои копии.')
  if(needed.has(source.id))copies.set(source.id,copy)
  if('children'in source){
   const from=source.children
   if(!('children'in copy)||from.length!==copy.children.length)throw Error('Структура копии отличается от исходника.')
   const to=copy.children
   for(let i=0;i<from.length;i++)pair(from[i],to[i])
  }
 }
 for(const root of view.sources!){
  const copy=root.clone()
  made.push(copy)
  if(copy.parent?.id!==view.page.id)view.page.appendChild(copy)
  pair(root,copy)
  copy.name=view.title==='Изменения макета'?root.name+' · Копия':
    view.sources!.length===1?view.title:root.name+' · '+view.title
 }
 for(const [key,n] of ids){
  const copy=copies.get(n.id)
  if(copy)ids.set(key,copy)
 }
}

// A second guard at the write site keeps an unresolved reference read-only.
export function checkNew(node:SceneNode,made:SceneNode[]){
 let current:BaseNode|null=node
 while(current&&current.type!=='PAGE'&&current.type!=='DOCUMENT'){
  if(made.some(n=>!n.removed&&n.id===current!.id))return
  current=current.parent
 }
 throw Error('Импорт остановлен, чтобы сохранить оригинал «'+node.name+'».')
}

export function placeFrames(view:Preview,made:SceneNode[],start:{x:number,y:number}){
 const roots=made.filter(n=>!n.removed&&n.parent?.id===view.page.id)
 const frames=roots.filter((n):n is FrameNode=>n.type==='FRAME')
 const loose=roots.filter(n=>n.type!=='FRAME')
 if(loose.length){
  const wrap=figma.createFrame()
  made.push(wrap)
  wrap.name=view.title
  wrap.fills=[];wrap.clipsContent=false
  const left=Math.min(...loose.map(n=>n.x)),top=Math.min(...loose.map(n=>n.y))
  const right=Math.max(...loose.map(n=>n.x+n.width)),bottom=Math.max(...loose.map(n=>n.y+n.height))
  wrap.resize(Math.max(1,right-left),Math.max(1,bottom-top))
  for(const node of loose){
   const x=node.x-left,y=node.y-top
   wrap.appendChild(node);node.x=x;node.y=y
  }
  frames.push(wrap)
 }
 if(!frames.length)throw Error('В пакете нет фреймов для импорта.')
 let x=start.x,y=start.y,height=0
 frames.forEach((frame,i)=>{
  if(i&&i%3===0){x=start.x;y+=height+100;height=0}
  frame.x=x;frame.y=y
  x+=frame.width+100;height=Math.max(height,frame.height)
 })
}
