import master from './original.json'
export const {names, files, db}=master
type Size=number|'fill'|'hug'
type Icon=keyof typeof master.icons
type Weight=400|500|600|700
type Anchor='MIN'|'MAX'|'CENTER'|'STRETCH'|'SCALE'
type Pos=[number,number,Anchor?,Anchor?]
type Opt={
  w?:Size,h?:Size, pad?:number[], gap?:number, align?:'MIN'|'CENTER'|'MAX', justify?:'MIN'|'CENTER'|'MAX'|'SPACE_BETWEEN',
  bg?:string, end?:string, r?:number, rt?:number, border?:string, sw?:number, dashed?:boolean, shadow?:boolean, blur?:number,
  clip?:boolean, pos?:Pos, opacity?:number, text?:string, font?:number, weight?:Weight, color?:string,
  lh?:number, center?:boolean, lines?:number, svg?:string, reuse?:string, maxW?:number, scroll?:boolean
}
export type Spec=Opt & {name:string,mode:'V'|'H'|'T'|'S'|'R',children:Spec[]}
const dark='#282829', white='#FFFFFF',mid='#747477',pale='#F1F1F3',green='#53C45E',muted='#838385'
const v=(name:string,opts:Opt,...children:Spec[]):Spec=>({name,mode:'V',w:'fill',h:'hug',...opts,children})
const h=(name:string,opts:Opt,...children:Spec[]):Spec=>({name,mode:'H',w:'fill',h:'hug',align:'CENTER',...opts,children})
const rect=(name:string,w:Size,h:Size,bg:string,r=0,o:Opt={}):Spec=>({name,mode:'R',w,h,bg,r,...o,children:[]})
function t(name:string,text:string,font:number,weight:Weight,lh:number,color=dark,opts:Opt={}):Spec{
 return {name,mode:'T',text,w:'hug',h:'hug',font,weight,lh,color,...opts,children:[]}
}
const one:Opt={w:'fill',lines:1}
const center:Opt={...one,center:true}
const glyphNames={x:'Закрыть',back:'Назад',next:'Вперёд',tick:'Сохранить',add:'Добавить',note:'Заметка',graph:'Схема',grid:'Библиотека',user:'Профиль',filter:'Фильтр',search:'Поиск',link:'Связать',sheets:'Библиотека',point:'Новый узел',trash:'Убрать',pen:'Изменить',more:'Ещё'}
function svg(name:string,w:number,height:number,view:string,content:string,opts:Opt={}):Spec{
 return {mode:'S',name,w,h:height,svg:'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+height+'" viewBox="'+view+'" fill="none">'+content+'</svg>',children:[],...opts}
}
const path=(d:string,c:string,stroke:number)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+stroke+'" stroke-linecap="round" stroke-linejoin="round"/>'
function ic(k:Icon,size:number,c=dark,sw=2){
 return svg('Иконка · '+glyphNames[k],size,size,'0 0 24 24',path(master.icons[k],c,sw))
}
function control(k:Icon,c=dark,fg=white,size=23,sw=2.3){
 return h('Кнопка · '+glyphNames[k],{w:46,h:46,bg:c,r:23,justify:'CENTER',reuse:'Навигация / '+glyphNames[k]},ic(k,size,fg,sw))
}
function header(title:string,editing=false,topic=false,map=false){
 return h('Заголовок экрана',{pad:[0,17,0,17],h:46,gap:5},
  editing?control('x',pale,dark,23,2.45):control(topic?'back':'user'),
  t('Заголовок',title,25,600,31,dark,center),
  editing?control('tick',green,white,31,2.9):control(map?'search':'filter'))
}
function system(){
 return [h('Dynamic Island',{w:124,h:36,r:18,bg:'#050505',pad:[0,12,0,0],justify:'MAX',pos:[139,13,'CENTER','MIN'],reuse:'iOS / Dynamic Island'},
  h('Камера',{w:12,h:12,bg:'#0E101B',r:6,justify:'CENTER'},rect('Объектив',6,6,'#171D35',3))),
  rect('Индикатор «Домой»',134,5,'#161617',2.5,{pos:[134,856,'CENTER','MAX']})]
}
function backdrop(){
 const arr:[string,number,number,number,string][]=[['Жильё',101,241,59,'#A9CB48'],['Дизайн',324,261,43,'#5B87E4'],['Сербия',201,443,90,'#87888C'],['Финансы',132,639,42,'#D96D9E']]
 return v('Подложка · Карта тем',{w:402,h:874,pos:[0,0,'STRETCH','STRETCH']},
  ...arr.map(([s,x,y,r,b])=>h(s,{w:r*2,h:r*2,bg:b,r,opacity:.098,blur:10,justify:'CENTER',pos:[x-r,y-r,'SCALE','SCALE']},t('Тема',s,Math.round(r*.32),600,Math.floor(r*.42),white,center))),
  rect('Добавить',56,56,'#60CE70',28,{opacity:.098,blur:10,pos:[173,771,'CENTER','MAX']}),
  rect('Док',136,68,'#99999C',34,{opacity:.075,blur:11,pos:[247,765,'MAX','MAX']}))
}
function tag(label:string){
 const paint=label==='Жильё'?'#557C19':master.tone[label as keyof typeof master.tone][0]
 return h('Тег · '+label,{w:'hug',h:25,bg:paint,r:7,pad:[0,10,0,10],justify:'CENTER',reuse:'Теги / '+label},t('Название тега',label,15,500,19,white))
}
function dock(map:boolean){
 const item=(k:'graph'|'grid',sel:boolean)=>h(glyphNames[k],{w:56,h:56,r:28,bg:sel?'#959698':undefined,justify:'CENTER'},ic(k,k==='graph'?29:26,white,k==='graph'?2.3:2.4))
 return h('Док',{h:68,gap:18,pad:[0,19,0,19]},
  h('Баланс',{w:'fill',h:1}),
  h('Новая запись',{w:56,h:56,bg:green,r:28,justify:'CENTER',reuse:'Док / Добавить'},ic('add',39,white,2.4)),
  h('Разделы',{w:'fill',h:68,justify:'MAX'},
   h('Переключатель',{w:'fill',maxW:136,h:68,r:34,bg:'#5D5E60',pad:[6,7,6,7],justify:'SPACE_BETWEEN',reuse:'Док / '+(map?'Карта тем':'Библиотека')},item('graph',map),item('grid',!map))))
}
const notesPreview=(i:number)=>i===0?'Жильё · Бюджет · Квартира в Белграде · Расходы на месяц':(db[i].body||'').replace(/\n+/g,' ')
export function reasonLabel(){
 return h('Основание',{w:'fill',justify:'MAX'},t('Совпадение','По тексту',13,400,17,'#D3D3D4'))
}
function card(i:number,topic:boolean){
 const d=db[i],byText=topic&&!d.tags.includes('Жильё')
 return v('Карточка · '+d.title,{h:130,bg:dark,r:18,pad:[15,16,11,16],gap:6,clip:true,reuse:'Карточка / '+(i===0?'Схема':'Заметка')},
  h('Заголовок и время',{h:24,gap:9},ic(i===0?'graph':'note',21,'#F9F9F9'),t('Заголовок',d.title,19,600,23,white,one),t('Время',d.time,16,500,20,'#EEEEEE')),
  t('Превью',notesPreview(i),16.5,400,21,'#F2F2F3',{w:'fill',h:'fill',lines:2}),
  h('Темы и совпадения',{gap:7,h:25},...d.tags.split(', ').map(tag),
   ...(byText?[reasonLabel()]:[])))
}
function library(topic:boolean){
 const ids=topic?[0,1,2,4]:[0,1,2,3,4,5]
 return v('Библиотека · содержимое',{h:'fill',pad:[87,0,41,0]},header(topic?'Жильё':'Библиотека',false,topic),
  v('Область записей',{h:'fill',pad:[31,16,21,16]},v('Прокрутка',{h:'fill',clip:true,scroll:true},v('Список записей',{gap:15},...ids.map(i=>card(i,topic))))),dock(false))
}
function topics(){
 const bubble=(s:keyof typeof master.tone,n:number,x:number,y:number,r:number)=>{
  const [bg,end]=master.tone[s],big=r===78,c=big?'#243610':white
  return v('Тема · '+s,{w:2*r,h:2*r,r,bg,end,pos:[x-r,y-r,'SCALE','SCALE'],align:'CENTER',justify:'CENTER',gap:2},
   t('Название',s,big?24:22,700,27,c,center),t('Количество',n+' записи',big?15:13,500,17,c,center))
 }
 return v('Темы · содержимое',{h:'fill',pad:[87,0,41,0]},header('Карта тем',false,false,true),
  v('Поле тем',{h:'fill'},bubble('Жильё',4,94,106,78),bubble('Дизайн',2,310,131,64),bubble('Сербия',2,205,299,64),bubble('Финансы',2,106,476,64)),dock(true))
}
function tabs(note:boolean){
 const tab=(label:string,k:Icon,on:boolean)=>h(label,{w:'fill',h:'fill',gap:12,justify:'CENTER',bg:on?white:undefined,r:12,border:on?'#DFDFE1':undefined,sw:.7},ic(k,20,on?dark:mid,k==='graph'?2.1:2),t('Тип',label,17.5,on?600:500,22,on?dark:mid))
 return h('Тип записи',{h:49,bg:'#EBEBED',r:15,pad:[3,3,3,3],gap:4,reuse:'Тип записи / '+(note?'Заметка':'Схема')},tab('Заметка','note',note),tab('Схема','graph',!note))
}
function fields(fresh:boolean,note:boolean){
 const blank=fresh&&note
 const fld=(name:string,...children:Spec[])=>v('Поле · '+name,{h:48},
  h('Значение',{h:'fill',gap:7,pad:[0,1,0,1]},...children),rect('Разделитель','fill',2,'#C2C2C5',1))
 return v('Свойства записи',{pad:[0,17,0,17],gap:14},
  fld('Теги',...(blank?[t('Подсказка','Теги',21,400,26,muted)]:note?[tag('Жильё'),tag('Сербия')]:[tag('Сербия')])),
  fld('Заголовок',t('Заголовок',blank?'Заголовок':note?db[1].title:db[0].title,22,blank?400:600,27,blank?muted:dark,one)))
}
function noteBody(fresh:boolean){
 if(fresh)return v('Редактор заметки',{pad:[21,17,0,17],h:'fill'},h('Текст заметки',{gap:2,h:28},rect('Курсор',2,28,'#53BF60',1),t('Текст','Текст',22,400,28,'#808082',{w:'fill'})))
 return v('Текст и связи',{h:'fill',pad:[21,17,57,17],gap:12},
  v('Текст заметки',{h:'fill',scroll:true,clip:true},t('Текст',db[1].body||'',19,400,27,'#222325',{w:'fill'})),
  v('Связанные схемы',{gap:16},rect('Разделитель','fill',1,'#DEDEE1'),
    t('Раздел','Связанные схемы',17,500,25,mid,one),
    h('Связь · Переезд',{h:66,pad:[0,17,0,18],bg:pale,r:17,gap:14},ic('graph',23,dark,2.2),t('Название','Переезд',18,600,23,dark,one),ic('next',18,mid))))
}
function dots(){
 let dots=''
 for(let y=2;y<=382;y+=20)for(let x=21;x<397;x+=20)dots+='M'+(x-1)+' '+y+'a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z'
 return svg('Точечная сетка',402,384,'0 0 402 384','<path fill="#CBCDCE" d="'+dots+'"/>',{opacity:.75,pos:[0,0,'CENTER','MIN']})
}
function branch(title:string,root=false){
 return h('Узел · '+title,{w:'hug',h:49,maxW:165,pad:[0,26,0,26],bg:root?dark:white,border:root?dark:'#C9CBC9',r:17,sw:1.35,justify:'CENTER',shadow:true,reuse:'Схема / '+title},t('Название',title,16.5,600,19,root?white:dark,{center:true}))
}
function linked(i:number){
 return v('Ссылка · '+db[i].title,{h:76,pad:[8,11,7,13],gap:3,bg:white,border:'#A1CEA9',sw:1.35,r:15,shadow:true,reuse:'Схема / Ссылка'},
  h('Источник',{gap:5,h:20},ic('note',16,'#288842',2.2),t('Тип','Заметка',13,600,17,'#2A7C39',one),ic('more',20,mid,3.8)),
  t('Заголовок',db[i].title,15.5,600,19,dark,{w:'fill',lines:2}))
}
function graph(empty:boolean,links:boolean,saved:boolean){
 const row=(n:string,...nodes:Spec[])=>h(n,{gap:29,pad:[0,23.5,0,23.5]},...nodes.map((sub,k)=>h(k?'Справа':'Слева',{w:'fill',justify:'CENTER'},sub)))
 const wire=(withRefs:boolean)=>svg('Линии связей',402,withRefs?226:113,'0 0 402 '+(withRefs?226:113),path('M201 1C201 56.5 105 56.5 105 112 M201 1C201 56.5 297 56.5 297 112'+(withRefs?' M105 112V225 M297 112V225':''),'#959CA1',2),{pos:[0,73,'STRETCH','MIN']})
 const tree=v('Структура схемы',{h:'fill',align:'CENTER',pad:[49.5,0,0,0],gap:62},wire(links),branch('Переезд',true),
  row('Ветки',branch('Жильё'),branch('Бюджет')),
  ...(links?[v('Связанные заметки',{pad:[0,0,0,0]},row('Ссылки',linked(1),linked(2)))]:[]))
 // Расстояние от нижнего края ветки до ссылки — 50.5.
 if(links){
   const sub=tree.children.pop()!
   const level=tree.children.pop()!
   tree.children.push(v('Ветки и ссылки',{gap:50.5},level,sub))
 }
 const first=h('Первый узел',{w:208,h:54,r:17,bg:white,border:'#85B28B',sw:1.6,dashed:true,gap:12,justify:'CENTER'},ic('add',23,'#2C8040',2.3),t('Действие','Первый узел',19,600,24,'#267739'))
 const add=h('Добавить узел',{w:182,h:50,bg:green,r:13,gap:10,justify:'CENTER',reuse:'Схема / Добавить'},ic('add',23,white,2.4),t('Действие','Добавить',19,600,24,white))
 return v('Редактор схемы',{h:'fill',pad:[saved?70:25,0,55,0],align:'CENTER'},
  v('Холст',{h:'fill',align:'CENTER',justify:empty?'CENTER':'MIN',pad:empty?[0,0,77,0]:[0,0,0,0]},dots(),empty?first:tree),
  ...(!empty?[add]:[]))
}
function editor(i:number){
 const note=i===1||i===8, fresh=i<7
 return v('Запись · содержимое',{h:'fill',pad:[89,0,0,0]},
   header(fresh?'Новая запись':note?'Заметка':'Схема',true),
   ...(fresh?[v('Выбор формата',{pad:[23,17,18,17]},tabs(note))]:[]),
   v('Данные записи',{h:'fill',pad:fresh?[0,0,0,0]:[45,0,0,0]},fields(fresh,note),note?noteBody(fresh):graph(i===2,i>=6,!fresh)))
}
function option(icon:Icon,title:string,description='',danger=false){
 return h('Действие · '+title,{h:68,pad:[0,13,0,17],gap:11,bg:'#F3F4F5',r:16},ic(icon,23,danger?'#CB3A3A':dark,2.1),
  v('Подписи',{gap:2},t('Действие',title,17.5,600,22,danger?'#BF3636':dark,one),
    ...(description?[t('Пояснение',description,14,400,17,mid,{w:'fill',lines:2})]:[])),ic('next',16,mid))
}
function picker(){
 const rows=db.slice(1).map((d,i)=>v('Запись · '+d.title,{h:77},
  h('Заметка',{h:'fill',pad:[0,13,0,9],gap:13},ic('note',23),
   v('Подписи',{gap:4},t('Заголовок',d.title,17.5,600,22,dark,one),t('Теги',d.tags,15,400,19,mid,one)),ic('add',23,green,2.4)),
   ...(i<4?[v('Отступ разделителя',{pad:[0,0,0,45]},rect('Разделитель','fill',1,'#E5E5E5'))]:[])))
 return v('Выбор заметки',{gap:10,h:'fill'},
  h('Поиск',{h:47,pad:[0,13,0,13],bg:pale,r:14,gap:11},ic('search',20,mid),t('Запрос','Поиск',17,400,21,mid,one)),
  v('Список заметок',{h:'fill',clip:true,scroll:true},...rows))
}
function overlay(i:number){
 const pick=i===5,add=i===4
 const title=pick?'Из библиотеки':add?'Добавить узел':'Квартира в Белграде'
 const content=pick?picker():v('Действия',{gap:10,pad:[add?9:0,0,0,0]},
  ...(add?[option('point','Новый узел','Ввести название'),option('sheets','Из библиотеки','Ссылка на существующую заметку')]:
    [option('note','Открыть заметку','Изменения будут видны во всех схемах'),option('add','Добавить ветку'),option('link','Связать с узлом'),option('trash','Убрать из схемы','Заметка останется в библиотеке',true)]))
 return v('Модальное окно',{w:402,h:874,justify:'MAX',pos:[0,0,'STRETCH','STRETCH']},
   rect('Затемнение',402,874,'#1D2027',0,{opacity:.25,pos:[0,0,'STRETCH','STRETCH']}),
   v('Панель · '+title,{h:pick?613:add?290:481,bg:white,rt:28,align:'CENTER',pad:[10,19,0,19]},
    rect('Индикатор',44,5,'#D6D6D8',2.5),
    h('Заголовок панели',{h:pick||add?66:64,pad:[10,0,0,0],gap:4},
      h('Назад',{w:44,h:44,justify:'CENTER'},...(pick?[ic('back',22,dark,2.4)]:[])),
      t('Заголовок',title,21,600,26,dark,center),
      h('Закрыть',{w:44,h:44,justify:'CENTER'},ic('x',21,mid,2.4))),content))
}
export const marker='Figma-AI-Bridge · Экран'
export function design(i:number){
 const core=i===7||i===12?library(i===12):i===9?topics():editor(i)
 return v(marker,{w:402,h:874,clip:true,bg:white},...(i<7?[backdrop()]:[]),core,...([4,5,11].includes(i)?[overlay(i)]:[]),...system())
}
