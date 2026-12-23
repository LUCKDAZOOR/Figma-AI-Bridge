import {guide} from './protocol'
export type Scope='selection'|'page'|'file'
type Dict=Record<string,any>
const clean=(f:unknown)=>f===figma.mixed?'MIXED':f
const fields=['x','y','width','height','rotation','opacity','visible','locked','layoutMode','layoutPositioning','layoutSizingHorizontal','layoutSizingVertical','counterAxisAlignItems','primaryAxisAlignItems','layoutWrap','itemSpacing','paddingLeft','paddingRight','paddingTop','paddingBottom','minWidth','maxWidth','minHeight','maxHeight','constraints','clipsContent','overflowDirection','cornerRadius','topLeftRadius','bottomLeftRadius','topRightRadius','bottomRightRadius','fills','strokes','strokeWeight','strokeAlign','effects','fillStyleId','strokeStyleId','textStyleId','effectStyleId','boundVariables','componentPropertyReferences','variantProperties','fontName','fontSize','textAlignHorizontal','lineHeight','letterSpacing','textAutoResize','textTruncation','maxLines','characters','reactions']
const map:Dict={characters:'text',fontName:'font',layoutMode:'layout',layoutSizingHorizontal:'widthMode',layoutSizingVertical:'heightMode',itemSpacing:'gap',cornerRadius:'radius',clipsContent:'clip',layoutPositioning:'position',textAlignHorizontal:'textAlign',textAutoResize:'autoResize',counterAxisAlignItems:'align',primaryAxisAlignItems:'justify'}
function hex(c:any){return '#'+[c.r,c.g,c.b].map(n=>Math.round(n*255).toString(16).padStart(2,'0')).join('').toUpperCase()}
function paints(v:any[]){
 return v.map(q=>q.type==='SOLID'?{color:hex(q.color),opacity:q.opacity??1,visible:q.visible!==false,blendMode:q.blendMode}:q.type==='IMAGE'?{type:'IMAGE',scaleMode:q.scaleMode,opacity:q.opacity}:q)
}
export function info(n:BaseNode,full=false):Dict{
 const result:Dict={id:n.id,type:n.type,name:n.name,parentId:n.parent?.id}
 if(n.type==='PAGE'||n.type==='DOCUMENT')return result
 const node=n as any
 for(const field of fields){
  if(!(field in node))continue
  let value:any=clean(node[field])
  if(value===undefined||value===null||value===''||Array.isArray(value)&&value.length===0)continue
  if(typeof value==='number')value=Math.round(value*1000)/1000
  if((field==='fills'||field==='strokes')&&Array.isArray(value))value=paints(value)
  if(field==='visible'&&value===true||field==='locked'&&value===false||field==='opacity'&&value===1||field==='rotation'&&value===0)continue
  if(field==='boundVariables'||field==='componentPropertyReferences'){if(Object.keys(value).length===0)continue}
  if(field.endsWith('Radius')&&field!=='cornerRadius'&&node.cornerRadius!==figma.mixed)continue
  if(field==='layoutMode'&&value==='NONE')continue
  if(!node.layoutMode||node.layoutMode==='NONE'){
   if(field.startsWith('padding')||['layoutWrap','itemSpacing','counterAxisAlignItems','primaryAxisAlignItems'].includes(field))continue
  }
  result[map[field]||field]=value
 }
 if(n.type==='INSTANCE')result.values=n.componentProperties
 if(n.type==='COMPONENT_SET'||(n.type==='COMPONENT'&&n.parent?.type!=='COMPONENT_SET'))result.definitions=n.componentPropertyDefinitions
 if(full&&n.type==='TEXT'&&n.characters.length&&[n.fontName,n.fontSize,n.fills,n.lineHeight,n.letterSpacing].includes(figma.mixed)){
  result.runs=n.getStyledTextSegments(['fontName','fontSize','lineHeight','letterSpacing','fills'])
 }
 return result
}
function pageFor(n:BaseNode){
 let p:BaseNode|null=n
 while(p&&p.type!=='PAGE')p=p.parent
 return p as PageNode|null
}
export function selection(){
 const a=figma.currentPage.selection
 return {page:figma.currentPage.name,pageId:figma.currentPage.id,count:a.length,first:a[0]?.name||'',one:a.length===1?a[0].id:null}
}
export async function exportTree(scope:Scope,hidden:boolean){
 const active=figma.currentPage
 const pages=scope==='file'?figma.root.children.filter(p=>!p.isPageDivider):[active]
 const selected=active.selection.slice()
 if(scope==='selection'&&!selected.length)throw Error('Сначала выдели фрейм или слой в Figma.')
 let count=0,total=0
 const warnings:string[]=[]
 const output:Dict={format:'figma-ai-bridge/snapshot-1',document:figma.root.name,activePageId:active.id,scope,includeHidden:hidden,commandGuide:guide,pages:[],warnings}
 async function walk(n:SceneNode,depth:number):Promise<Dict>{
  if(++count>25000||depth>120)throw Error('Слишком много слоёв. Выгрузи одну страницу или несколько выбранных фреймов.')
  let obj:Dict
  try{obj=info(n,true)}catch(e){obj={id:n.id,name:n.name,type:n.type};warnings.push('Частичные свойства '+n.id+' · '+String(e))}
  if(n.type==='INSTANCE')try{const m=await n.getMainComponentAsync();if(m)obj.main={id:m.id,name:m.name,setId:m.parent?.type==='COMPONENT_SET'?m.parent.id:undefined,remote:m.remote}}catch(_e){warnings.push('Не удалось прочитать источник '+n.id)}
  total+=JSON.stringify(obj).length
  if(total>18000000)throw Error('Выгрузка слишком большая. Выдели часть макета и повтори экспорт.')
  if('children'in n){
    obj.children=[]
    for(const child of n.children)if(hidden||child.visible) obj.children.push(await walk(child,depth+1))
  }
  return obj
 }
 for(const p of pages){
   await p.loadAsync()
   const roots=scope==='selection'?selected:p.children.filter(n=>hidden||n.visible)
   const part:Dict={name:p.name,id:p.id,roots:[]}
   for(const root of roots)part.roots.push(await walk(root,0))
   output.pages.push(part)
 }
 output.nodeCount=count
 return {json:JSON.stringify(output),count,warnings:warnings.length}
}
export {pageFor}
