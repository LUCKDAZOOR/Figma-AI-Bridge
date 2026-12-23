import {Spec, design, names, reasonLabel} from './spec'
export type Container=FrameNode|ComponentNode
export const PAINT=(hex:string):SolidPaint=>({type:'SOLID',color:rgb(hex)})
function rgb(s:string){return {r:parseInt(s.substr(1,2),16)/255,g:parseInt(s.substr(3,2),16)/255,b:parseInt(s.substr(5,2),16)/255}}
const fonts=['Regular','Medium','Semi Bold','Bold'].map(style=>({family:'Inter',style}))
export async function preload(nodes:SceneNode[]){
 const f=new Map<string,FontName>()
 function addFont(ff:FontName){f.set(ff.family+'/'+ff.style,ff)}
 fonts.forEach(addFont)
 for(const node of nodes)if('findAllWithCriteria'in node)for(const tx of node.findAllWithCriteria({types:['TEXT']})){
  if(tx.characters.length>0)tx.getRangeAllFontNames(0,tx.characters.length).forEach(addFont)
  else if(tx.fontName!==figma.mixed)addFont(tx.fontName)
 }
 await Promise.all(Array.from(f.values()).map(ff=>figma.loadFontAsync(ff)))
}
export function linear(n:Container,mode:'V'|'H',w:number,height:number){
 n.layoutMode=mode==='H'?'HORIZONTAL':'VERTICAL'
 n.resize(w,height)
 n.layoutSizingHorizontal='FIXED'
 n.layoutSizingVertical='FIXED'
 n.paddingLeft=n.paddingRight=n.paddingTop=n.paddingBottom=0
 n.itemSpacing=0;n.primaryAxisAlignItems='MIN';n.counterAxisAlignItems='MIN'
 n.clipsContent=false;n.fills=[]
 return n
}
export function frame(name:string,w:number,height:number,mode:'V'|'H'='V'){
 const n=figma.createFrame();n.name=name;linear(n,mode,w,height);return n
}
const keys=['Заголовок','Время','Превью','Тег','Второй тег','Показать второй тег','По тексту']
type Asset={node:ComponentNode,props:Record<string,string>}
function cardSpec(s:Spec):Spec{
 const result=JSON.parse(JSON.stringify(s)) as Spec
 const footer=result.children[2]
 const tag=footer.children[0]
 if(!footer||!tag)throw Error('Карточка без тегов')
 const next=JSON.parse(JSON.stringify(tag)) as Spec
 tag.name='Основной тег';tag.children[0].name='Тег'
 next.name='Дополнительный тег';next.children[0].name='Второй тег'
 next.children[0].text='Сербия';next.bg='#CD4987'
 delete tag.reuse;delete next.reuse
 const reason=reasonLabel()
 footer.children=[tag,next,reason]
 return result
}
function required(n:Container|InstanceNode,name:string,type:'TEXT'|'FRAME'){
 const found=n.findAll(item=>item.name===name&&item.type===type)
 if(found.length!==1)throw Error('Не найден слой «'+name+'»')
 return found[0] as FrameNode|TextNode
}
export function renderer(kit:FrameNode){
 const library=new Map<string,Asset>()
 function visuals(n:FrameNode|RectangleNode|ComponentNode,s:Spec){
  n.fills=s.bg?[PAINT(s.bg)]:[]
  if(s.bg&&s.end)n.fills=[{type:'GRADIENT_LINEAR',gradientTransform:[[.40,.80,-.02],[-.80,.4,.70]],gradientStops:[
    {position:0,color:{...rgb(s.bg),a:1}},{position:1,color:{...rgb(s.end),a:1}}]}]
  if(s.r)n.cornerRadius=s.r
  if(s.rt)n.topLeftRadius=n.topRightRadius=s.rt
  if(s.border){n.strokes=[PAINT(s.border)];n.strokeWeight=s.sw||1;n.strokeAlign='CENTER'}
  if(s.dashed)n.dashPattern=[6,5]
  if(s.shadow)n.effects=[{type:'DROP_SHADOW',color:{r:.09,g:.11,b:.15,a:.06},offset:{x:0,y:3},radius:6,visible:true,blendMode:'NORMAL'}]
  if(s.blur)n.effects=[{type:'LAYER_BLUR',blurType:'NORMAL',radius:s.blur,visible:true}]
 }
 function place(parent:Container,n:FrameNode|RectangleNode|TextNode|ComponentNode|InstanceNode,s:Spec,isMaster=false){
  if(n.parent!==parent)parent.appendChild(n)
  if(s.pos&&!isMaster){
   n.layoutPositioning='ABSOLUTE'
   n.x=s.pos[0];n.y=s.pos[1]
   if('constraints' in n)n.constraints={horizontal:s.pos[2]||'MIN',vertical:s.pos[3]||'MIN'}
   return
  }
  if(s.maxW)n.maxWidth=s.maxW
  if(s.w==='fill'&&!isMaster)n.layoutSizingHorizontal='FILL'
  if(s.h==='fill'&&!isMaster)n.layoutSizingVertical='FILL'
  if(s.w==='hug'&&(n.type==='TEXT'||n.type==='FRAME'||n.type==='COMPONENT'))n.layoutSizingHorizontal='HUG'
  if(s.h==='hug'&&(n.type==='TEXT'||n.type==='FRAME'||n.type==='COMPONENT'))n.layoutSizingVertical='HUG'
 }
 function makeText(parent:Container,s:Spec){
  const n=figma.createText();parent.appendChild(n);n.name=s.name
  n.fontName=fonts[((s.weight||400)-400)/100]
  n.fontSize=s.font||16;n.letterSpacing={unit:'PERCENT',value:-2.2}
  n.lineHeight={unit:'PIXELS',value:s.lh||20}
  n.fills=[PAINT(s.color||'#282829')]
  n.characters=s.text||''
  n.textAlignHorizontal=s.center?'CENTER':'LEFT'
  n.textAlignVertical='CENTER'
  if(s.w==='fill'){
   n.textAutoResize=s.h==='fill'?'NONE':'HEIGHT'
   n.resize(Math.max(8,parent.width-parent.paddingLeft-parent.paddingRight),s.lh||20)
   n.textAutoResize=s.h==='fill'?'NONE':'HEIGHT'
  }else n.textAutoResize='WIDTH_AND_HEIGHT'
  if(s.lines){n.textTruncation='ENDING';n.maxLines=s.lines}
  place(parent,n,s)
  return n
 }
 function master(s:Spec):Asset{
  const key=s.reuse!
  const prev=library.get(key)
  if(prev)return prev
  const isCard=key.indexOf('Карточка /')===0
  const shape=isCard?cardSpec(s):s
  const node=figma.createComponent()
  kit.appendChild(node)
  node.name=key
  container(kit,node,shape,true)
  const props:Record<string,string>={}
  function bind(label:string,layer:string,flag?:boolean){
   const bool=flag!==undefined
   const target=required(node,layer,bool?'FRAME':'TEXT')
   const id=bool?node.addComponentProperty(label,'BOOLEAN',flag!):node.addComponentProperty(label,'TEXT',(target as TextNode).characters)
   target.componentPropertyReferences=bool?{visible:id}:{characters:id}
   props[label]=id
  }
  if(isCard){keys.slice(0,5).forEach(k=>bind(k,k));bind(keys[5],'Дополнительный тег',false);bind(keys[6],'Основание',false)}
  else if(key==='Схема / Ссылка')bind('Заголовок','Заголовок')
  else if(key.indexOf('Теги /')===0)bind('Название тега','Название тега')
  const asset={node,props};library.set(key,asset)
  return asset
 }
 function instance(parent:Container,s:Spec){
  const {node,props}=master(s)
  const n=node.createInstance();parent.appendChild(n);n.name=s.name
  place(parent,n,s)
  const p:Record<string,string|boolean>={}
  if(s.reuse!.startsWith('Карточка /')){
   const header=s.children[0].children,footer=s.children[2].children
   const tags=footer.filter(v=>v.name.startsWith('Тег · '))
   const vals=[header[1].text!,header[2].text!,s.children[1].text!,tags[0].children[0].text!,tags.length>1?tags[1].children[0].text!:'Сербия',tags.length>1,footer.some(f=>f.name==='Основание')]
   keys.forEach((key,i)=>p[props[key]]=vals[i])
   n.setProperties(p)
   const chip=required(n,'Основной тег','FRAME')
   chip.fills=[PAINT(tags[0].bg!)]
   if(tags.length>1)required(n,'Дополнительный тег','FRAME').fills=[PAINT(tags[1].bg!)]
  }else if(props['Заголовок']){
   p[props['Заголовок']]=s.children[1].text!
   n.setProperties(p)
  }
  if(Object.keys(p).length){
   const applied=n.componentProperties
   for(const k of Object.keys(p))if(!applied[k]||applied[k].value!==p[k])throw Error('Ошибка свойств '+n.name)
  }
  return n
 }
 function container(parent:Container,n:Container,s:Spec,isMaster=false){
  const isCard=!!s.reuse&&s.reuse.startsWith('Карточка /')
  const initialWidth=typeof s.w==='number'?s.w:isMaster?(s.maxW||(isCard?370:s.reuse==='Схема / Ссылка'?163:368)):Math.max(1,parent.width-parent.paddingLeft-parent.paddingRight)
  const initialHeight=typeof s.h==='number'?s.h:Math.max(1,s.h==='fill'?parent.height-parent.paddingTop-parent.paddingBottom:40)
  linear(n,s.mode==='V'?'V':'H',initialWidth,initialHeight)
  visuals(n,s);n.clipsContent=!!s.clip
  const pad=s.pad||[0,0,0,0]
  n.paddingTop=pad[0];n.paddingRight=pad[1];n.paddingBottom=pad[2];n.paddingLeft=pad[3]
  n.primaryAxisAlignItems=s.justify||'MIN'
  n.counterAxisAlignItems=s.align||'MIN'
  n.itemSpacing=s.gap||0
  place(parent,n,s,isMaster)
  for(const item of s.children)draw(n,item)
  // Fit to content when the last child has been inserted.
  if(s.w==='hug')n.layoutSizingHorizontal='HUG'
  if(s.h==='hug')n.layoutSizingVertical='HUG'
  if(s.scroll)n.overflowDirection='VERTICAL'
 }
 function draw(parent:Container,s:Spec):SceneNode{
  if(s.reuse)return instance(parent,s)
  if(s.mode==='T')return makeText(parent,s)
  let n:FrameNode|RectangleNode
  if(s.mode==='S'){
   n=figma.createNodeFromSvg(s.svg!);n.name=s.name;parent.appendChild(n);n.clipsContent=false
   place(parent,n,s)
  }else if(s.mode==='R'){
   n=figma.createRectangle();parent.appendChild(n);n.name=s.name
   n.resize(typeof s.w==='number'?s.w:1,typeof s.h==='number'?s.h:1)
   visuals(n,s);place(parent,n,s)
  }else{
   n=figma.createFrame();parent.appendChild(n);n.name=s.name;container(parent,n,s)
  }
  if(s.opacity!==undefined)n.opacity=s.opacity
  return n
 }
 function build(stage:FrameNode,index:number){
  const root=frame(names[index-1],402,874)
  stage.appendChild(root);root.clipsContent=true;root.fills=[PAINT('#FFFFFF')]
  const tree=design(index)
  const n=draw(root,{...tree,w:'fill',h:'fill'}) as FrameNode
  if(n.width<400||n.height<872||n.layoutMode!=='VERTICAL'||!n.findOne(x=>x.type==='TEXT'))throw Error('Не удалось собрать '+root.name)
  return root
 }
 return {build, library}
}
