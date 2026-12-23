import {scan,execute,defaultPage,missing} from './migrate'
import {names} from './spec'
import {example} from './protocol'
import {plan,apply,fontsFor} from './engine'
import {exportTree,selection} from './export'
figma.showUI(__html__,{width:440,height:612,title:'Figma-AI-Bridge',themeColors:true})
let busy=false
let pending:{raw:string,signature:string,importing:boolean,pageId:string}|null=null
let previous=''
function post(type:string,data:object={}){figma.ui.postMessage({type,...data})}
function state(){post('state',{...selection(),document:figma.root.name})}
figma.on('selectionchange',state)
figma.on('currentpagechange',state)
async function list(){
 const inv=await scan()
 const items=inv.all.map(e=>({id:e.node.id,label:e.node.name,index:e.index,page:e.page.name,done:e.done})).sort((a,b)=>a.index-b.index)
 const add=missing(inv).map(i=>names[i-1])
 const page=defaultPage(inv)
 const identity=JSON.stringify([items,page.id,add,inv.all.map(e=>[e.node.width,e.node.height,e.node.children.map(c=>c.id)])])
 return {inv,items,add,page,identity}
}
async function request(m:any){
 switch(m.type){
 case 'ready':state();post('example',{text:JSON.stringify(example,null,2)});return
 case 'close':figma.closePlugin();return
 case 'export':{
   if(!['selection','page','file'].includes(m.scope))throw Error('Выбери область экспорта')
   const result=await exportTree(m.scope,!!m.hidden)
   post('exported',{...result,mode:m.mode,name:'figma-ai-bridge-'+m.scope+'.json'})
   return
 }
 case 'png':{
   const arr=figma.currentPage.selection.slice()
   if(arr.length!==1||!('exportAsync'in arr[0]))throw Error('Для PNG выдели один фрейм или слой.')
   const n=arr[0] as SceneNode & ExportMixin
   const bytes=await n.exportAsync({format:'PNG',constraint:Math.max(n.width,n.height)>2048?{type:n.width>n.height?'WIDTH':'HEIGHT',value:2048}:{type:'SCALE',value:1}})
   post('image',{bytes});return
 }
 case 'preview':
 case 'previewImport':{
   pending=null
   const importing=m.type==='previewImport'
   const view=await plan(m.raw,importing)
   await fontsFor(view)
   if(importing&&figma.currentPage.id!==view.page.id)throw Error('Страница изменилась. Проверь импорт ещё раз.')
   pending={raw:m.raw,signature:view.signature,importing,pageId:view.page.id}
   post('preview',{rows:view.rows,title:view.title,page:view.page.name,importing,copies:view.sources?.map(n=>n.name),sourcePages:view.sourcePages})
   return
 }
 case 'apply':
 case 'applyImport':{
   const batch=pending;pending=null
   if(!batch||batch.importing!==(m.type==='applyImport'))throw Error('Сначала проверь пакет.')
   if(batch.importing&&batch.pageId!==figma.currentPage.id)throw Error('Ты сменил страницу. Проверь импорт ещё раз на нужной странице.')
   const view=await plan(batch.raw,batch.importing)
   if(batch.signature!==view.signature)throw Error('После проверки изменились слои или выделение. Проверь пакет заново.')
   const r=await apply(view)
   if(batch.importing){
    post('success',{title:'Импорт завершён',message:'Новых фреймов — '+r.frames+'. Они выделены на странице «'+view.page.name+'». Исходные слои сохранены.'})
    return
   }
   post('success',{title:'Правки применены',message:'Выполнено команд — '+r.count+'. Создано слоёв — '+r.created+'. Изменено существующих — '+r.edited+'.'})
   return
 }
 case 'inventory':{
   const {items,add,page,identity,inv}=await list()
   previous=identity
   post('inventory',{items,add,where:page.name,skipped:inv.skipped})
   return
 }
 case 'migrate':{
  const cur=await list()
  if(!previous||cur.identity!==previous)throw Error('Список макетов изменился. Обнови его перед применением.')
  previous=''
  figma.commitUndo()
  try{
   const result=await execute(cur.inv,new Set<string>(m.selected),!!m.complete)
   post('success',{title:result.issues.length?'Сборка с замечаниями':'Auto Layout готов',message:'Обновлено экранов — '+result.edited+'. Добавлено — '+result.added+'.',issues:result.issues})
  }finally{figma.commitUndo()}
  return
 }
 default:throw Error('Неизвестный запрос.')
 }
}
figma.ui.onmessage=async m=>{
 if(busy)return
 busy=true
 try{await request(m)}catch(e){post('error',{message:e instanceof Error?e.message:String(e),request:m.type})}
 finally{busy=false}
}
