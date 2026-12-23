import {fmt} from './protocol'
import {info,pageFor} from './export'
import {PAINT} from './render'
import {importSources,copyScreens,checkNew,placeFrames} from './import'
type Dict=Record<string,any>
type Item=SceneNode|PageNode
type Ref={id:string,name:string,type:string,node?:Item,parent?:Ref,mode?:string,position?:string,owner?:string,hasInstance?:boolean}
export type Preview={rows:{name:string,action:string,detail:string,ref:string}[],title:string,signature:string,ids:Map<string,Item>,commands:Dict[],fonts:FontName[],page:PageNode,sources?:SceneNode[],sourcePages?:string[]}
const err=(m:string):never=>{throw new Error(m)}
function str(v:any,label:string,max=256):string{
 if(typeof v!=='string'||!v.trim()||v.length>max)err('Проверь поле '+label)
 return v
}
function obj(v:any,label:string):Dict{
 if(!v||typeof v!=='object'||Array.isArray(v))err('Нужен объект '+label)
 return v
}
function allowed(v:Dict,keys:string[]){
 for(const k of Object.keys(v))if(!keys.includes(k))err('Неизвестное поле «'+k+'»')
}
function num(v:any,k:string,min:number,max:number,whole=false){
 if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max||whole&&!Number.isInteger(v))err('Неверное значение '+k+' ('+min+'…'+max+')')
}
function one(v:any,opts:string[],label:string){if(typeof v!=='string'||!opts.includes(v))err('Проверь '+label+'. Разрешены '+opts.join(', '))}
const keysByOp:Record<string,string[]>={
 create:['key','parent','type','props'],clone:['key','parent','target','props'],instance:['key','parent','source','props'],set:['target','props','expect'],move:['target','parent','index'],variants:['key','name','items'],link:['target','to','action','trigger','animation','ms','replace']
}
const names:Record<string,string>={create:'Создать',clone:'Дублировать',set:'Изменить',instance:'Экземпляр',move:'Перенести',variants:'Варианты',link:'Переход'}
const kinds=['FRAME','COMPONENT','TEXT','ELLIPSE','RECTANGLE']
const containers=['PAGE','SECTION','FRAME','COMPONENT']
const layouts=['FRAME','COMPONENT','COMPONENT_SET']
const propEnums:Record<string,string[]>={
 layout:['NONE','HORIZONTAL','VERTICAL'],align:['MIN','CENTER','MAX'],justify:['MIN','CENTER','MAX','SPACE_BETWEEN'],
 widthMode:['FIXED','FILL','HUG'],heightMode:['FIXED','FILL','HUG'],position:['ABSOLUTE','AUTO'],
 textAlign:['LEFT','RIGHT','CENTER','JUSTIFIED'],autoResize:['NONE','WIDTH_AND_HEIGHT','HEIGHT']
}
const nums:Record<string,number[]>={opacity:[0,1],x:[-1000000,1000000],y:[-1000000,1000000],width:[.01,100000],height:[.01,100000],radius:[0,10000],strokeWidth:[0,200],gap:[-5000,10000],fontSize:[1,1500],letterSpacing:[-100,500],lineHeight:[1,3000]}
const propKeys=['text','font','name','fill','stroke','clip','visible','pad','values','maxLines',...Object.keys(nums),...Object.keys(propEnums)]
function hasAuto(n?:Ref){return !!n&&['HORIZONTAL','VERTICAL'].includes(n.mode||'')}
function validateProps(p:Dict,n:Ref){
 allowed(p,propKeys)
 const mode=p.layout??n.mode
 const auto=mode==='VERTICAL'||mode==='HORIZONTAL'
 const pos=p.position??n.position
 for(const [k,v] of Object.entries(p)){
  if(nums[k])num(v,k,nums[k][0],nums[k][1])
  if(propEnums[k])one(v,propEnums[k],k)
  if(['text','font','fontSize','letterSpacing','lineHeight','maxLines','autoResize','textAlign'].includes(k)&&n.type!=='TEXT')err(k+' относится к текстовому слою')
  if(['layout','gap','pad','align','justify','clip'].includes(k)&&!layouts.includes(n.type))err('Контейнер '+n.type+' не поддерживает '+k)
  if(['gap','pad','align','justify'].includes(k)&&!auto)err('Для '+k+' сначала задай layout')
  if(k==='radius'&&!['FRAME','COMPONENT','COMPONENT_SET','RECTANGLE','INSTANCE'].includes(n.type))err('Скругление недоступно для '+n.type)
  if(k==='name')str(v,k,512)
  if(['GROUP','SECTION','SLICE'].includes(n.type)&&!['x','y','visible','opacity','name','width','height'].includes(k))err('Сначала выбери фрейм или слой внутри группы')
  if(['TEXT','RECTANGLE','ELLIPSE','VECTOR','LINE','POLYGON','STAR','FRAME','INSTANCE','COMPONENT','COMPONENT_SET','SECTION','SLICE','GROUP'].indexOf(n.type)===-1)err('Неподдерживаемый тип слоя '+n.type)
  if(k==='text'&&(typeof v!=='string'||v.length>100000))err('Нужен текст длиной до 100 000 символов')
  if(k==='maxLines'&&v!==null)num(v,k,1,1000,true)
  if(k==='font'){allowed(obj(v,k),['family','style']);str(v.family,'family');str(v.style,'style')}
  if(['clip','visible'].includes(k)&&typeof v!=='boolean')err(k+' требует true или false')
  if(k==='fill'||k==='stroke')if(v!==null&&(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v)))err('Нужен цвет #RRGGBB или null')
  if(k==='pad'){
   if(!Array.isArray(v)||v.length!==4)err('pad должен содержать 4 отступа')
   for(const a of v)num(a,k,0,10000)
  }
  if(k==='position'&&!hasAuto(n.parent))err('Для position нужен родитель с Auto Layout')
  if((k==='x'||k==='y')&&hasAuto(n.parent)&&pos!=='ABSOLUTE')err('Внутри Auto Layout координаты требуют position ABSOLUTE')
  if(k==='widthMode'||k==='heightMode'){
   if(v==='FILL'&&(!hasAuto(n.parent)||pos==='ABSOLUTE'))err('Для FILL нужен родитель с Auto Layout и обычное позиционирование')
   if(v==='HUG'&&!auto&&!(n.type==='TEXT'&&hasAuto(n.parent)))err('HUG требует Auto Layout')
  }
  if(k==='values'){
    if(n.type!=='INSTANCE')err('values доступны только экземпляру')
    for(const [a,b] of Object.entries(obj(v,k))){
     if(!a||['__proto__','constructor','prototype'].includes(a)||!['string','boolean'].includes(typeof b))err('Неверное свойство экземпляра '+a)
     if(n.node?.type==='INSTANCE'&&!Object.prototype.hasOwnProperty.call(n.node.componentProperties,a))err('Не найдено свойство экземпляра '+a)
    }
  }
  if(n.hasInstance&&!['text','font','fontSize','letterSpacing','textAlign','fill','opacity','visible','values','lineHeight'].includes(k))err('Вложенный слой экземпляра. Измени основной компонент.')
 }
 n.mode=mode;n.position=pos
}
const labels:Dict={name:'Название',text:'Текст',font:'Шрифт',fontSize:'Кегль',lineHeight:'Высота строки',letterSpacing:'Трекинг',maxLines:'Строк',width:'Ширина',height:'Высота',radius:'Радиус',gap:'Интервал',pad:'Отступы',fill:'Заливка',stroke:'Обводка',strokeWidth:'Толщина',layout:'Auto Layout',align:'По поперечной оси',justify:'По главной оси',position:'Позиция',widthMode:'Ширина',heightMode:'Высота',visible:'Видимость',opacity:'Непрозрачность',clip:'Обрезка',textAlign:'Выравнивание',autoResize:'Размер текста',values:'Свойства'}
const terms:Dict={HORIZONTAL:'по горизонтали',VERTICAL:'по вертикали',MIN:'начало',MAX:'конец',CENTER:'центр',SPACE_BETWEEN:'распределить',ON_CLICK:'Нажатие',ON_HOVER:'Наведение',ON_PRESS:'Удержание',ON_DRAG:'Перетаскивание',CHANGE_TO:'сменить вариант',NAVIGATE:'перейти',BACK:'назад',CLOSE:'закрыть',SWAP:'заменить',OVERLAY:'наложение',SMART_ANIMATE:'Smart Animate',INSTANT:'мгновенно',DISSOLVE:'плавно'}
const term=(v:string)=>Object.prototype.hasOwnProperty.call(terms,v)?terms[v]:v
function readable(k:string,v:any):string{
 if(v===null)return 'нет'
 if(typeof v==='boolean')return v?'да':'нет'
 if(typeof v==='number')return k==='opacity'?Math.round(v*100)+'%':String(v)
 if(typeof v==='string')return ['name','text'].includes(k)?'«'+v+'»':term(v)
 if(k==='font'&&v.family)return v.family+' '+v.style
 if(k==='pad')return v.join(' / ')
 if(v.unit)return v.value===undefined?v.unit:v.value+(v.unit==='PERCENT'?'%':'')
 return JSON.stringify(v)
}
function describe(p:Dict,old?:Dict){
 const result:string[]=[]
 if(!old&&p.width&&p.height)result.push(p.width+' × '+p.height)
 for(const [k,v] of Object.entries(p)){
  if(!old&&(k==='name'||p.width&&p.height&&(k==='width'||k==='height')))continue
  let before=old?.[k]
  if(old&&k==='pad'&&old.paddingTop!==undefined)before=[old.paddingTop,old.paddingRight,old.paddingBottom,old.paddingLeft]
  if(old&&(k==='fill'||k==='stroke')){
    const paints=old[k+'s']
    if(paints?.length===1&&paints[0].color)before=paints[0].color
  }
  const a=before===undefined?'':readable(k,before)+' → '
  result.push((labels[k]||k)+' '+a+readable(k,v))
 }
 return result.join('  ·  ')
}
function refFromNode(node:Item,seen:Map<string,Ref>):Ref{
 const cached=seen.get(node.id)
 if(cached)return cached
 const parent=node.parent&&node.parent.type!=='DOCUMENT'?refFromNode(node.parent,seen):undefined
 const r:Ref={id:node.id,node,name:node.name,type:node.type,parent,mode:'layoutMode'in node?node.layoutMode:undefined,position:'layoutPositioning'in node?node.layoutPositioning:undefined,hasInstance:parent?.type==='INSTANCE'||!!parent?.hasInstance}
 seen.set(node.id,r)
 return r
}
function readPlan(raw:string):Dict{
 if(typeof raw!=='string'||raw.length>2000000)err('Размер команды превышает 2 млн символов')
 let data:Dict
 try{data=JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*/i,'').replace(/\x60\x60\x60$/,''))}
 catch(_e){return err('Не удалось прочитать JSON. Вставь весь блок команды или открой файл .json.')}
 if(['figma-ai-bridge/snapshot-1','con.text/snapshot-1'].includes(data?.format))err('Это экспорт для анализа. Пришли его в чат и загрузи полученные команды.')
 allowed(obj(data,'пакета'),['format','title','document','pageId','commands'])
 if(data.format!==fmt&&data.format!=='con.text/1')err('Ожидается формат '+fmt)
 if(data.title!==undefined)str(data.title,'title',180)
 if(!Array.isArray(data.commands)||data.commands.length<1||data.commands.length>500)err('В пакете должно быть от 1 до 500 команд')
 return data
}
function validateLink(c:Dict,src:Ref,dest:Ref|undefined){
 const trigger=c.trigger??'ON_CLICK',action=c.action??'NAVIGATE'
 one(trigger,['ON_CLICK','ON_DRAG','ON_HOVER','ON_PRESS'],'trigger')
 one(action,['NAVIGATE','CHANGE_TO','OVERLAY','SWAP','BACK','CLOSE'],'action')
 if(c.replace!==undefined&&typeof c.replace!=='boolean')err('replace должно быть логическим')
 if(c.ms!==undefined)num(c.ms,'ms',10,5000)
 if(c.animation!==undefined)one(c.animation,['SMART_ANIMATE','DISSOLVE','INSTANT'],'animation')
 if(action==='BACK'||action==='CLOSE'){
  if(dest||c.animation||c.ms)err('Для возврата и закрытия убери to, animation и ms')
 }else if(!dest||!['COMPONENT','FRAME','INSTANCE'].includes(dest.type))err('Нужна цель перехода to')
 if(action==='CHANGE_TO'){
   let host:Ref|undefined=src
   while(host&&host.type!=='COMPONENT')host=host.parent
   if(!host||host.parent?.type!=='COMPONENT_SET'||!dest||dest.type!=='COMPONENT'||dest.parent?.id!==host.parent.id||dest.id===host.id)err('Для CHANGE_TO нужны разные варианты одного компонента')
 }
 if(src.node&&!('setReactionsAsync'in src.node))err('Этот слой не поддерживает переходы')
}
export async function plan(raw:string,importing=false):Promise<Preview>{
 const d=readPlan(raw),page=figma.currentPage
 if(d.document!==undefined&&d.document!==figma.root.name)err('Этот пакет для другого файла. Открой «'+String(d.document)+'».')
 // Imports resolve document-wide IDs. The active page is always the destination.
 if(!importing&&d.pageId!==undefined&&d.pageId!==page.id)err('Открой страницу с ID '+String(d.pageId))
 const sourcePages=new Map<string,string>()
 const seen=new Map<string,Ref>(),ids=new Map<string,Item>(),refs=new Map<string,Ref>(),fonts=new Map<string,FontName>()
 const snapshots:Dict[]=[],rows:Preview['rows']=[],triggers=new Set<string>()
 const pageRef=refFromNode(page,seen)
 const remember=(ff:FontName)=>fonts.set(ff.family+'\u0000'+ff.style,ff)
 function loadText(node:TextNode){
   if(node.characters.length)node.getRangeAllFontNames(0,node.characters.length).forEach(remember)
   else if(node.fontName!==figma.mixed)remember(node.fontName)
 }
 async function resolve(ref:string,canPage=false){
   str(ref,'ссылки')
   if(ref==='$page'&&canPage)return pageRef
   if(ref.startsWith('@'))return refs.get(ref)??err('Не определена ссылка '+ref)
   const hit=ids.get(ref)
   if(hit)return refFromNode(hit,seen)
   if(ref==='$selection'&&page.selection.length!==1)err('Выдели ровно один слой.')
   if(ref!=='$selection'&&!/^[I0-9:;.-]+$/.test(ref))err('Укажи ID слоя, $selection или @ключ')
   const n=ref==='$selection'?page.selection[0]:await figma.getNodeByIdAsync(ref)
   if(!n||n.type==='PAGE'||n.type==='DOCUMENT'||n.removed)return err('Слой '+ref+' не найден'+(importing?' в этом файле. Проверь исходный файл и ID слоя.':''))
   const owner=pageFor(n)
   if(!owner)return err('Не найдена страница слоя '+ref)
   if(!importing&&owner.id!==page.id)err('Слой «'+n.name+'» на другой странице')
   if(importing&&!sourcePages.has(owner.id)){
    if(owner.id!==page.id)await owner.loadAsync()
    sourcePages.set(owner.id,owner.name)
   }
   ids.set(ref,n)
   const state=info(n)
   if('children'in n)state.childIds=n.children.map(child=>child.id)
   if(n.parent)state.parent=info(n.parent)
   snapshots.push(state)
   if(n.type==='TEXT')loadText(n)
   return refFromNode(n,seen)
 }
 function editable(r:Ref){
  let a:Ref|undefined=r
  while(a){
    if(a.node&&'locked'in a.node&&a.node.locked)err('Заблокирован слой «'+a.name+'»')
    a=a.parent
  }
 }
 async function holder(ref:string|undefined){
  const n=await resolve(ref??'$page',true)
  if(!containers.includes(n.type)||n.hasInstance)err('Слой «'+n.name+'» не принимает вложенные элементы')
  editable(n);return n
 }
 const commands=d.commands as Dict[]
 for(let i=0;i<commands.length;i++){
  try{
   const c=obj(commands[i],'команды'),op=str(c.op,'op')
   if(!Object.prototype.hasOwnProperty.call(keysByOp,op))err('Неизвестная команда '+op)
   allowed(c,['op',...keysByOp[op]])
   // Redirect section parents to the active page, even for a remote source.
   if(importing&&c.parent&&c.parent!=='$page'&&(await resolve(c.parent)).type==='SECTION')c.parent='$page'
   const create=['create','clone','instance','variants'].includes(op)
   let r:Ref,detail='',base=''
   if(create){
    str(c.key,'key',80)
    if(!/^[A-Za-z][A-Za-z\d_-]*$/.test(c.key)||refs.has('@'+c.key))err('Нужен уникальный латинский key')
    const id='@'+c.key
    if(op==='variants'){
      str(c.name,'name')
      if(!Array.isArray(c.items)||c.items.length<2||new Set(c.items).size!==c.items.length)err('Укажи минимум два разных варианта')
      const items:Ref[]=c.items.map((key:string)=>refs.get(key)??err('Вариант должен быть создан в этом пакете'))
      if(items.some(t=>t.type!=='COMPONENT'||t.parent?.id!==items[0].parent?.id||t.parent?.type==='COMPONENT_SET'||!t.name.includes('='))||new Set(items.map(x=>x.name)).size!==items.length)err('Нужны разные компоненты одного родителя с именами вида Режим=Вкл')
      r={name:c.name,id,type:'COMPONENT_SET',parent:items[0].parent}
      for(const item of items)item.parent=r
      detail=items.map(x=>x.name).join(' · ')
    }else{
      const parent=await holder(c.parent)
      const src=op==='create'?undefined:await resolve(op==='instance'?c.source:c.target)
      if(op==='create')one(c.type,kinds,'type')
      if(op==='instance'&&src?.type!=='COMPONENT')err('source должен указывать на компонент')
      if(op==='clone'&&src&&(src.hasInstance||!kinds.concat(['GROUP','INSTANCE','VECTOR']).includes(src.type)))err('Нельзя клонировать этот слой')
      const type=op==='create'?c.type:op==='instance'?'INSTANCE':src!.type
      r={id,type,name:c.props?.name||src?.name||c.key,parent,mode:src?.mode||'NONE'}
      let a:Ref|undefined=parent
      while(a){if(a.id===src?.id)err('Нельзя вложить объект в себя');a=a.parent}
      if(type==='TEXT'&&op==='create')remember({family:'Inter',style:'Regular'})
      if(src?.node&&'findAllWithCriteria'in src.node)src.node.findAllWithCriteria({types:['TEXT']}).forEach(loadText)
      base=(src?'Из «'+src.name+'» · ':'')+'В «'+parent.name+'»'
    }
    refs.set(id,r)
   }else{
    r=await resolve(c.target);editable(r)
    if(op==='set'){
      if(c.expect!==undefined){
       const old=r.node?info(r.node):{name:r.name,type:r.type}
       for(const [k,v] of Object.entries(obj(c.expect,'expect')))if(old[k]!==v)err('Слой «'+r.name+'» изменился. Проверь '+k)
      }
    }else if(op==='move'){
      if(c.parent===undefined)err('Укажи parent')
      const parent=await holder(c.parent)
      if(r.parent?.type==='COMPONENT_SET'||r.hasInstance||r.type==='COMPONENT_SET'||r.type==='SECTION')err('Нельзя перенести этот слой')
      if(c.index!==undefined)num(c.index,'index',0,500000,true)
      let a:Ref|undefined=parent
      while(a){if(a.id===r.id)err('Нельзя вложить слой в самого себя');a=a.parent}
      r.parent=parent;r.position='AUTO'
      detail='В «'+parent.name+'»'+(c.index!==undefined?' · № '+(c.index+1):'')
    }else{
      const dest=c.to!==undefined?await resolve(c.to):undefined
      validateLink(c,r,dest)
      const tr=c.trigger||'ON_CLICK',tk=r.id+' / '+tr
      if(triggers.has(tk))err('Повтор перехода с тем же триггером')
      triggers.add(tk)
      if(r.node&&'reactions'in r.node&&r.node.reactions.some(a=>a.trigger?.type===tr)&&!c.replace)err('У слоя уже есть такой переход. Для замены нужен replace: true')
      detail=(c.replace?'Замена · ':'')+term(tr)+' → '+term(c.action||'NAVIGATE')+(dest?' «'+dest.name+'» · '+term(c.animation||'DISSOLVE')+(c.animation==='INSTANT'?'':' '+(c.ms||200)+' мс'):'')
    }
   }
   if(c.props!==undefined||op==='set'||op==='create'){
     const p=obj(c.props,'props')
     if(!Object.keys(p).length&&op==='set')err('Пустой набор изменений')
     validateProps(p,r)
     if(p.font)remember(p.font)
     if(r.type==='INSTANCE'&&r.node?.type==='INSTANCE'&&p.values)r.node.findAllWithCriteria({types:['TEXT']}).forEach(loadText)
     detail=[base,describe(p,op==='set'?(r.node?info(r.node):{}):undefined)].filter(Boolean).join(' · ')
   }
   rows.push({name:r.name,action:names[op],ref:r.id,detail:detail||base})
  }catch(e){err('Шаг '+(i+1)+'. '+(e instanceof Error?e.message:String(e)))}
 }
 const signature=JSON.stringify([page.id,figma.root.name,page.selection.map(x=>x.id),snapshots,rows])
 const view:Preview={rows,title:d.title||'Изменения макета',signature,ids,commands,fonts:Array.from(fonts.values()),page}
 if(importing){
  if(figma.currentPage.id!==page.id)err('Страница изменилась. Проверь импорт ещё раз.')
  view.sources=importSources(view)
  view.sourcePages=Array.from(sourcePages.values())
  view.signature+=JSON.stringify([page.name,Array.from(sourcePages.entries()),view.sources.map(n=>[n.id,n.name,n.parent?.id,n.width,n.height])])
 }
 return view
}
export async function fontsFor(view:Preview){
 for(const f of view.fonts){try{await figma.loadFontAsync(f)}catch(_e){err('Нет шрифта '+f.family+' '+f.style+'. Изменения не применены.')}}
}
function properties(n:SceneNode,p:Dict){
 const a=n as any
 if(p.name!==undefined)n.name=p.name
 if(p.layout!==undefined&&a.layoutMode!==p.layout){
   const w=n.width,h=n.height
   a.layoutMode=p.layout
   if(p.layout!=='NONE'){a.resize(Math.max(0.01,w),Math.max(0.01,h));a.layoutSizingHorizontal='FIXED';a.layoutSizingVertical='FIXED'}
 }
 if(p.position!==undefined)a.layoutPositioning=p.position
 if(p.width!==undefined||p.height!==undefined){
  const wm=a.layoutSizingHorizontal,hm=a.layoutSizingVertical
  a.resize(p.width??Math.max(.01,n.width),p.height??Math.max(.01,n.height))
  if(p.width===undefined&&wm&&wm!=='FIXED')a.layoutSizingHorizontal=wm
  if(p.height===undefined&&hm&&hm!=='FIXED')a.layoutSizingVertical=hm
 }
 if(p.pad)[a.paddingTop,a.paddingRight,a.paddingBottom,a.paddingLeft]=p.pad
 for(const [k,v] of [['gap','itemSpacing'],['align','counterAxisAlignItems'],['justify','primaryAxisAlignItems'],['x','x'],['y','y'],['radius','cornerRadius'],['strokeWidth','strokeWeight'],['opacity','opacity'],['clip','clipsContent'],['visible','visible']]){
   if(p[k]!==undefined)a[v]=p[k]
 }
 if(n.type==='TEXT'){
  if(p.font)n.fontName=p.font
  if(p.fontSize!==undefined)n.fontSize=p.fontSize
  if(p.text!==undefined)n.characters=p.text
  if(p.lineHeight!==undefined)n.lineHeight={unit:'PIXELS',value:p.lineHeight}
  if(p.letterSpacing!==undefined)n.letterSpacing={unit:'PIXELS',value:p.letterSpacing}
  if(p.textAlign)n.textAlignHorizontal=p.textAlign
  if(p.autoResize==='HEIGHT'||(!p.autoResize&&(p.widthMode==='FILL'||p.width!==undefined)&&n.textAutoResize==='WIDTH_AND_HEIGHT')){
   n.textAutoResize='HEIGHT'
   n.resize(Math.max(n.width,1),Math.max(n.height,1));n.textAutoResize='HEIGHT'
  }else if(p.autoResize)n.textAutoResize=p.autoResize
  if(p.maxLines!==undefined){n.textTruncation='ENDING';n.maxLines=p.maxLines;if(p.maxLines===null)n.textTruncation='DISABLED'}
 }
 if(p.fill!==undefined)a.fills=p.fill?[PAINT(p.fill)]:[]
 if(p.stroke!==undefined)a.strokes=p.stroke?[PAINT(p.stroke)]:[]
 if(p.widthMode)a.layoutSizingHorizontal=p.widthMode
 if(p.heightMode)a.layoutSizingVertical=p.heightMode
 if(n.type==='INSTANCE'&&p.values)n.setProperties(p.values)
}
function fresh(type:string):FrameNode|ComponentNode|TextNode|RectangleNode|EllipseNode{
 switch(type){
  case 'FRAME':return figma.createFrame()
  case 'COMPONENT':return figma.createComponent()
  case 'TEXT':return figma.createText()
  case 'RECTANGLE':return figma.createRectangle()
  case 'ELLIPSE':return figma.createEllipse()
  default:return err('Тип слоя неизвестен')
 }
}
export async function apply(view:Preview){
 if(view.page!==figma.currentPage&&view.page.id!==figma.currentPage.id)err('Страница изменилась. Проверь команды ещё раз.')
 const ids=new Map(view.ids),made:SceneNode[]=[],changed=new Set<SceneNode>()
 const ref=(key:string):SceneNode=>{
   const n=ids.get(key)
   return (!n||n.type==='PAGE'||n.removed)?err('Слой '+key+' недоступен'):n
 }
 const host=(key?:string)=>{
   const p=!key||key==='$page'?view.page:ref(key)
   if(!('appendChild'in p))return err('Не удалось добавить слой')
   if(view.sources&&p.type!=='PAGE')checkNew(p,made)
   return p
 }
 function origin(){
  const nodes=figma.currentPage.children.filter(n=>view.sources||n.visible)
  if(!nodes.length)return {x:Math.round(figma.viewport.center.x-190),y:Math.round(figma.viewport.center.y-180)}
  return {x:Math.max(...nodes.map(n=>n.x+n.width))+100,y:Math.min(...nodes.map(n=>n.y))}
 }
 const start=origin()
 let step=0
 figma.commitUndo()
 try{
  if(view.sources)copyScreens(view,ids,made)
  for(const c of view.commands){
   step++
   const p=c.props||{}
   if(view.sources&&['link','move','set'].includes(c.op)){
    const target=ref(c.target)
    checkNew(target,made)
    if(c.op==='move'&&!made.includes(target))made.push(target)
   }
   if(c.op==='link'){
     const n=ref(c.target)
     if(!('setReactionsAsync'in n))return err('Переход не поддерживается')
     const trigger:Trigger={type:c.trigger||'ON_CLICK'}
     const action=c.action||'NAVIGATE'
     const transition:Transition|null=c.animation==='INSTANT'?null:{type:c.animation||'DISSOLVE',duration:(c.ms??200)/1000,easing:{type:'EASE_IN_AND_OUT'}}
     const actionData:Action=(action==='BACK'||action==='CLOSE')?{type:action}:{type:'NODE',destinationId:ref(c.to).id,navigation:action,transition}
     const old=n.reactions.slice()
     if(!c.replace&&old.some(a=>a.trigger?.type===trigger.type))err('Триггер уже занят')
     const list=old.filter(item=>item.trigger?.type!==trigger.type)
     list.push({trigger,actions:[actionData]})
     await n.setReactionsAsync(list)
     if(view.sources&&figma.currentPage.id!==view.page.id)err('Страница изменилась. Проверь импорт ещё раз.')
     changed.add(n)
   }else if(c.op==='move'){
     const n=ref(c.target),dest=host(c.parent)
     if(c.index===undefined)dest.appendChild(n)
     else{if(c.index>dest.children.length)err('Индекс больше количества слоёв');dest.insertChild(c.index,n)}
     changed.add(n)
   }else if(c.op==='set'){
     const n=ref(c.target)
     properties(n,p);changed.add(n)
   }else if(c.op==='variants'){
     const parts=c.items.map((key:string)=>ref(key)) as ComponentNode[]
     if(view.sources)parts.forEach(n=>checkNew(n,made))
     const dest=parts[0]?.parent
     if(!dest||!('appendChild'in dest)||dest.type==='DOCUMENT')return err('Нет родителя у вариантов')
     const set=figma.combineAsVariants(parts,dest)
     made.push(set);ids.set('@'+c.key,set);set.name=c.name
   }else{
     const dest=host(c.parent)
     let n:SceneNode
     if(c.op==='clone')n=ref(c.target).clone()
     else if(c.op==='instance'){
       const source=ref(c.source)
       if(source.type!=='COMPONENT')return err('Нет исходного компонента')
       n=source.createInstance()
     }else n=fresh(c.type)
     made.push(n)
     if(n.parent?.id!==dest.id)dest.appendChild(n)
     if(c.op==='create'){
       n.name=p.name||c.key
       if(n.type==='FRAME'||n.type==='COMPONENT'){n.fills=[];n.clipsContent=false}
       if(n.type==='TEXT'){n.fontName=p.font??{family:'Inter',style:'Regular'};n.fontSize=16;n.fills=[PAINT('#282829')];n.textAutoResize='WIDTH_AND_HEIGHT'}
     }
     if(dest.type==='PAGE'){
      n.x=p.x??Math.max(start.x,...made.filter(x=>x!==n&&!x.removed&&x.parent?.id===dest.id).map(x=>x.x+x.width+72))
      n.y=p.y??start.y
     }
     ids.set('@'+c.key,n)
     properties(n,p)
   }
  }
  if(view.sources)placeFrames(view,made,start)
 }catch(e){
  if(view.sources){
   let partial=false
   for(const n of made.slice().reverse())try{if(!n.removed)n.remove()}catch(_err){partial=true}
   figma.commitUndo()
   return err((step?'Шаг '+step+'. ':'')+(e instanceof Error?e.message:String(e))+
    (partial?' Отмени незавершённый импорт через Ctrl+Z или ⌘Z.':' Импорт отменён.'))
  }
  figma.commitUndo()
  return err('Шаг '+step+'. '+(e instanceof Error?e.message:String(e))+' Если на холсте есть частичные изменения, отмени их через Ctrl+Z или ⌘Z.')
 }
 figma.commitUndo()
 const roots=made.filter(n=>!n.removed&&n.parent?.id===view.page.id)
 const focus=roots.length?roots:Array.from(changed).concat(made).filter(n=>!n.removed&&n.visible).slice(0,1)
 if(focus.length)try{view.page.selection=focus;figma.viewport.scrollAndZoomIntoView(focus)}catch(_e){}
 return {created:made.length,edited:Array.from(changed).filter(n=>!made.includes(n)).length,count:step,frames:roots.length}
}
