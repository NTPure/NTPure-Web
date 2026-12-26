/* Regular mode keeps the original storage. Extension-authorised private tabs
   use a transient, per-tab store shared only with their own settings iframe. */
(()=>{
 'use strict';
 let parentStore=null;
 try{if(parent!==window&&parent.location.origin===location.origin)parentStore=parent.NTPureViewStore;}catch{}
 const privateView=!!parentStore?.privateView||document.documentElement.dataset.ntpurePrivate==='true';
 if(!privateView){
  // Defer accessing localStorage so the existing error handling works even if storage is blocked.
  globalThis.NTPureViewStore={privateView:false,storage:{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)}};
  return;
 }
 const owner=parentStore?.privateView?parentStore:null;
 if(owner){
  globalThis.NTPureViewStore=owner;
  document.documentElement.dataset.ntpurePrivate='true';
  return;
 }
 const values=new Map(),themes=new Map();
 let state='loading',message='Copying normal preferences…',dirty=false;
 const targets=()=>{const result=[window];try{const frame=document.getElementById('settings-frame')?.contentWindow;if(frame&&frame.location.origin===location.origin&&frame.NTPureViewStore===store)result.push(frame);}catch{}return result;};
 function notify(key=null,oldValue=null,newValue=null){
  // No writes to browser storage. Notify the same-tab views asynchronously.
  setTimeout(()=>{for(const target of targets()){target.dispatchEvent(new target.StorageEvent('storage',{key,oldValue,newValue}));if(key===null)target.dispatchEvent(new target.Event('ntpure-private-sync'));}},0);
 }
 const storage={
  getItem:k=>values.get(k)??null,
  setItem(k,v){const value=String(v),old=values.get(k)??null;if(old!==value){if(k!=='ntpure-icon-cache-v2')dirty=true;values.set(k,value);notify(k,old,value);}},
  removeItem(k){const old=values.get(k)??null;if(values.delete(k)){if(k!=='ntpure-icon-cache-v2')dirty=true;notify(k,old,null);}}
 };
 const store={privateView:true,storage,themes,get state(){return state;},get message(){return message;},markChanged(){dirty=true;}};
 globalThis.NTPureViewStore=store;
 function receive(e){
  if(e.source!==window||e.origin!==location.origin||e.data?.type!=='ntpure-private-sync-result'||state!=='loading')return;
  window.removeEventListener('message',receive);clearTimeout(timer);
  const {ok,snapshot,error}=e.data;
  try{
   if(!ok||!snapshot||!Array.isArray(snapshot.shortcuts)||snapshot.shortcuts.length!==90||!Array.isArray(snapshot.themes))throw Error(error||'Normal preferences are unavailable.');
   if(dirty)throw Error('Private preferences were edited before the copy completed. Reload to try again.');
   values.set('amoled-ntp-shortcuts-v2',JSON.stringify(snapshot.shortcuts));
   values.set('ntp-am-settings-v1',JSON.stringify(snapshot.preferences));
   if(snapshot.wallpaper)values.set('ntp-am-wallpaper-v1',JSON.stringify(snapshot.wallpaper));
   values.set('ntpure-menu-theme',snapshot.menuTheme==='light'?'light':'dark');
   values.set('ntpure-reduce-effects',String(snapshot.reduceVisualEffects===true));
   for(const theme of snapshot.themes)themes.set(theme.name,{name:theme.name,prefs:theme.prefs,wallpaper:theme.wallpaper?JSON.stringify(theme.wallpaper):null});
   state='ready';message='Normal preferences copied. Changes here stay in this private tab.';
  }catch(err){state='unavailable';message=err.message||'Normal preferences could not be copied.';}
  notify();
 }
 const timer=setTimeout(()=>{if(state==='loading'){state='unavailable';message='Private preference synchronisation timed out. Reload with a normal NTPure tab open.';window.removeEventListener('message',receive);notify();}},12000);
 window.addEventListener('message',receive);
 window.addEventListener('pagehide',()=>{clearTimeout(timer);window.removeEventListener('message',receive);},{once:true});
 window.postMessage({type:'ntpure-private-sync-ready'},location.origin);
})();
