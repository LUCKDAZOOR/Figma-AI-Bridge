export const fmt='figma-ai-bridge/1'
export const guide={
 format:fmt,
 example:{format:fmt,title:'Отступы',commands:[{op:'set',target:'$selection',props:{layout:'VERTICAL',gap:12,pad:[16,16,16,16]}}]},
 ref:'Use node ID, $selection for one selected node on the active page, $page for the active page as parent, @key for a previously created object. Optional document must match the file name. Edits require the active page to match pageId when supplied. Import resolves IDs across the current file and creates frames on the active page regardless of pageId.',
 syntax:[
 'create {key,type,parent?,props} type FRAME|COMPONENT|TEXT|RECTANGLE|ELLIPSE. parent defaults to $page. For a text node set text. Default typeface Inter Regular.',
 'set {target,props,expect?} expect is an optional object checking old scalar values, e.g. {name:"Card",type:"FRAME",text:"Title"}.',
 'clone {target,key,parent?,props?} duplicates onto $page by default.',
 'move {target,parent,index?} reparent or reorder, index starts at 0. Cannot move pages, component sets, variants, or instance children.',
 'variants {key,name,items} combine 2+ newly created @component references under one parent. Name each like State=On or State=Off, then use @key for the set.',
 'instance {key,source,parent?,props?} source is a component, not a component set. Use props.values with exact property names on instances.',
 'link {target,to?,action?,trigger?,animation?,ms?,replace?} action NAVIGATE|CHANGE_TO|OVERLAY|SWAP|BACK|CLOSE, trigger ON_CLICK|ON_DRAG|ON_HOVER|ON_PRESS, animation INSTANT|SMART_ANIMATE|DISSOLVE, ms 10..5000. Omit to and animation for BACK/CLOSE. replace:true only to overwrite the same trigger.'
 ],
 props:{
 geometry:'name, x, y (free or absolute), width, height, radius, opacity 0..1, visible, fill or stroke (#RRGGBB or null), strokeWidth, clip',
 layout:'layout HORIZONTAL|VERTICAL|NONE, gap, pad [top,right,bottom,left], align MIN|CENTER|MAX, justify MIN|CENTER|MAX|SPACE_BETWEEN, widthMode and heightMode FIXED|HUG|FILL, position AUTO|ABSOLUTE (in Auto Layout only)',
 text:'text, font {family,style}, fontSize, lineHeight (px), letterSpacing (px), textAlign LEFT|CENTER|RIGHT|JUSTIFIED, autoResize NONE|HEIGHT|WIDTH_AND_HEIGHT, maxLines (integer or null)',
 instance:'values {exact property name: string or boolean}'
 },
 limits:'1..500 commands. No arbitrary code, deletion or networking. Edits operate on one page. Import applies changes to copies. New root nodes are placed to the right if x and y omitted. Export describes structure and appearance, not an importable copy.'
}
export const example={format:fmt,title:'Переключатель «Связанные записи»',commands:[
 {op:'create',type:'FRAME',key:'board',props:{name:'Figma-AI-Bridge · Пример',width:378,height:292,layout:'VERTICAL',pad:[26,24,26,24],gap:22,fill:'#F4F4F5',radius:26}},
 {op:'create',type:'TEXT',key:'title',parent:'@board',props:{name:'Заголовок',text:'Связанные записи',fontSize:23,font:{family:'Inter',style:'Semi Bold'},fill:'#262628'}},
 {op:'create',type:'COMPONENT',key:'off',parent:'@board',props:{name:'Режим=Выкл',width:62,height:36,radius:18,layout:'HORIZONTAL',pad:[4,4,4,4],align:'CENTER',justify:'MIN',fill:'#A5A7AB'}},
 {op:'create',type:'ELLIPSE',key:'offDot',parent:'@off',props:{name:'Ползунок',width:28,height:28,fill:'#FFFFFF'}},
 {op:'create',type:'COMPONENT',key:'on',parent:'@board',props:{name:'Режим=Вкл',width:62,height:36,radius:18,layout:'HORIZONTAL',pad:[4,4,4,4],align:'CENTER',justify:'MAX',fill:'#53C45E'}},
 {op:'create',type:'ELLIPSE',key:'onDot',parent:'@on',props:{name:'Ползунок',width:28,height:28,fill:'#FFFFFF'}},
 {op:'variants',key:'switch',name:'Переключатель',items:['@off','@on']},
 {op:'set',target:'@switch',props:{layout:'HORIZONTAL',width:330,height:78,pad:[20,18,20,18],gap:20,align:'CENTER',fill:'#FFFFFF',radius:16}},
 {op:'link',target:'@off',to:'@on',action:'CHANGE_TO',animation:'SMART_ANIMATE',ms:200},
 {op:'link',target:'@on',to:'@off',action:'CHANGE_TO',animation:'SMART_ANIMATE',ms:200},
 {op:'create',type:'FRAME',key:'row',parent:'@board',props:{name:'Настройка',layout:'HORIZONTAL',width:330,height:72,pad:[18,16,18,16],gap:14,align:'CENTER',fill:'#282829',radius:16}},
 {op:'create',type:'TEXT',key:'note',parent:'@row',props:{name:'Подпись',text:'Показать связи',fontSize:17,fill:'#FFFFFF',widthMode:'FILL',autoResize:'HEIGHT'}},
 {op:'instance',key:'demo',source:'@off',parent:'@row',props:{name:'Показать связи'}}
]}
