/* Plan a bounded import without modifying the existing shortcuts or browser bookmarks. */
globalThis.NTPureBookmarkImport=Object.freeze({
 plan(existing,prefs,entries){
  if(!Array.isArray(existing)||existing.length!==90||!Array.isArray(entries))throw Error('Invalid bookmark collection.');
  const slots=existing.map(x=>x?structuredClone(x):null),seen=new Set(),paths=new Map();
  const urlOf=url=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password&&u.hostname.includes('.')?u.href:null;}catch{return null;}};
  for(const slot of slots)for(const item of slot?.type==='folder'?slot.items:[slot]){const u=urlOf(item?.url);if(u)seen.add(u);}
  let pages=prefs.pageCount,added=0,duplicate=0,unsupported=0,capacity=0;
  const indices=prefs.layoutStyle==='grouped'?Array.from({length:90},(_,i)=>i):Array.from({length:5},(_,page)=>Array.from({length:prefs.gridColumns*prefs.gridRows},(_,i)=>page*18+i)).flat();
  const free=()=>indices.find(i=>slots[i]===null)??-1;
  const insert=slot=>{const i=free();if(i<0)return false;slots[i]=slot;if(prefs.layoutStyle!=='grouped')pages=Math.max(pages,Math.floor(i/18)+1);return true;};
  for(const entry of entries){
   const url=urlOf(entry?.url);
   if(!url||url.length>4096||!Array.isArray(entry.path)||entry.path.some(x=>typeof x!=='string')||typeof entry.name!=='string'){unsupported++;continue;}
   if(seen.has(url)){duplicate++;continue;}
   const name=entry.name.trim()||new URL(url).hostname;
   const path=entry.path.filter(Boolean).join(' / ');
   if(name.length>512||path.length>480){unsupported++;continue;}
   const item={name,url};
   if(path){
    const match=indices.find(i=>slots[i]?.type==='folder'&&slots[i].name===path&&Array.isArray(slots[i].items)&&slots[i].items.length<24);
    let folder=paths.get(path);
    if(!folder&&match!==undefined){folder=slots[match];if(prefs.layoutStyle!=='grouped')pages=Math.max(pages,Math.floor(match/18)+1);}
    if(!folder||folder.items.length>=24){
     let suffix=1;let label=path;
     while(slots.some(x=>x?.type==='folder'&&x.name===label))label=path+' ('+(++suffix)+')';
     folder={type:'folder',name:label,items:[]};
     if(!insert(folder)){capacity++;continue;}
     paths.set(path,folder);
    }
    paths.set(path,folder);folder.items.push(item);
   }else if(!insert(item)){capacity++;continue;}
   seen.add(url);added++;
  }
  return {slots,pages,added,duplicate,unsupported,capacity,total:entries.length};
 }
});
(()=>{
 if(typeof document==='undefined')return;
 const section=document.getElementById('bookmark-import-section');if(!section)return;
 const preview=section.querySelector('#bookmark-preview'),summary=section.querySelector('#bookmark-summary'),apply=section.querySelector('#bookmark-apply');
 let staged=null;
 function clear(){staged=null;preview.hidden=true;summary.textContent='';}
 section.querySelector('#bookmark-cancel').addEventListener('click',clear);
 section.querySelector('details').addEventListener('toggle',()=>{if(!section.querySelector('details').open)clear();});
 document.addEventListener('ntpure-settings-leave',clear);
 window.addEventListener('pagehide',clear);
 window.addEventListener('message',e=>{
  const frame=document.getElementById('ntpure-bookmark-frame');
  if(!frame||e.source!==frame.contentWindow||e.origin!=='chrome-extension://'+new URL(frame.src).host||e.data?.type!=='ntpure-bookmarks-preview'||section.hidden||section.closest('[hidden]'))return;
  clear();
  try{
   if(backupBusy||NTPureThemes.busy||!flushPreferences())throw Error('Settings are busy. Try again.');
   const raw=NTPureViewStore.storage.getItem(STORAGE_KEY),settingsRaw=NTPureViewStore.storage.getItem(SETTINGS_KEY);
   if(raw!==null){const data=JSON.parse(raw);if(!Array.isArray(data)||data.length<8||data.length>90)throw Error('Existing shortcuts could not be read safely. Nothing changed.');}
   const prefs=readPreferences(),plan=NTPureBookmarkImport.plan(readSites(),prefs,e.data.entries);
   summary.textContent=plan.added+' of '+plan.total+' bookmarks can be imported. '+plan.duplicate+' duplicates, '+plan.unsupported+' unsupported or oversized, '+plan.capacity+' beyond available shortcut capacity.'+(plan.pages>prefs.pageCount?' Shortcut pages will increase to '+plan.pages+'.':'')+' Original browser bookmarks are unchanged.';
   staged={plan,prefs,raw,settingsRaw};apply.disabled=!plan.added;preview.hidden=false;
   section.querySelector('details').dispatchEvent(new Event('ntpure-reveal-expanded',{bubbles:true}));
  }catch(error){summary.textContent=error.message;apply.disabled=true;preview.hidden=false;}
 });
 apply.addEventListener('click',e=>{
  if(!e.isTrusted||!staged||!staged.plan.added)return;
  const {plan,prefs,raw,settingsRaw}=staged;
  if(backupBusy||NTPureThemes.busy||!flushPreferences()||NTPureViewStore.storage.getItem(STORAGE_KEY)!==raw||NTPureViewStore.storage.getItem(SETTINGS_KEY)!==settingsRaw){clear();setStatus('Shortcuts or display preferences changed. Read bookmarks again.',true);return;}
  try{
   const changes=[[STORAGE_KEY,JSON.stringify(plan.slots)]];
   if(plan.pages!==prefs.pageCount)changes.push([SETTINGS_KEY,JSON.stringify({...prefs,pageCount:plan.pages})]);
   commitNtpStorage(NTPureViewStore.storage,changes);syncAllPreferences();
   clear();setStatus(plan.added+' bookmarks imported. Original browser bookmarks are unchanged.');
  }catch(error){clear();setStatus(error.message||'Bookmark import failed. Nothing was imported.',true);}
 });
})();
