/* Regular mode keeps the original storage. Extension-authorised private tabs
   use a transient, per-tab store shared only with their own settings iframe. */
(()=>{
 'use strict';
 let parentStore=null;
 try{if(parent!==window&&parent.location.origin===location.origin)parentStore=parent.NTPureViewStore;}catch{}
 const backupKeys=new Set(['amoled-ntp-shortcuts-v2','ntp-am-settings-v1','ntp-am-wallpaper-v1','ntpure-menu-theme','ntpure-reduce-effects']);
 const backupChanged=k=>{if(backupKeys.has(k))window.dispatchEvent(new Event('ntpure-backup-change'));};
 const privateView=!!parentStore?.privateView||document.documentElement.dataset.ntpurePrivate==='true';
 if(!privateView){
  // Defer accessing localStorage so the existing error handling works even if storage is blocked.
  globalThis.NTPureViewStore={privateView:false,storage:{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>{localStorage.setItem(k,v);backupChanged(k);},removeItem:k=>{localStorage.removeItem(k);backupChanged(k);}}};
  return;
 }
 const owner=parentStore?.privateView?parentStore:null;
 if(owner){
  globalThis.NTPureViewStore=owner;
  document.documentElement.dataset.ntpurePrivate='true';
  return;
 }
 const values=new Map(),themes=new Map();
 let state='loading',message='',dirty=false,configKey=null,iconKey=null,inFlight=false,timer=0,requestTimer=0;
 const targets=()=>{const result=[window];try{const frame=document.getElementById('settings-frame')?.contentWindow;if(frame&&frame.location.origin===location.origin&&frame.NTPureViewStore===store)result.push(frame);}catch{}return result;};
 function notify(key=null,oldValue=null,newValue=null){
  // No writes to browser storage. Notify only the same-tab settings and home.
  setTimeout(()=>{for(const target of targets()){target.dispatchEvent(new target.StorageEvent('storage',{key,oldValue,newValue}));if(key===null)target.dispatchEvent(new target.Event('ntpure-private-sync'));}},0);
 }
 const storage={
  getItem:k=>values.get(k)??null,
  setItem(k,v){const value=String(v),old=values.get(k)??null;if(old!==value){if(k!=='ntpure-icon-cache-v2')dirty=true;values.set(k,value);backupChanged(k);notify(k,old,value);}},
  removeItem(k){const old=values.get(k)??null;if(values.delete(k)){if(k!=='ntpure-icon-cache-v2')dirty=true;backupChanged(k);notify(k,old,null);}}
 };
 const store={privateView:true,storage,themes,get state(){return state;},get message(){return message;},markChanged(){dirty=true;}};
 globalThis.NTPureViewStore=store;
 function receive(e){
  if(e.source!==window||e.origin!==location.origin||e.data?.type!=='ntpure-private-sync-result'||!inFlight)return;
  inFlight=false;clearTimeout(timer);
  const {ok,snapshot,error,configKey:nextConfig,iconKey:nextIcons}=e.data;
  try{
   if(!ok||!snapshot||typeof nextConfig!=='string'||typeof nextIcons!=='string'||!Array.isArray(snapshot.shortcuts)||snapshot.shortcuts.length!==90||!Array.isArray(snapshot.themes))throw Error(error||'Normal preferences are unavailable.');
   if(configKey!==nextConfig){
    // The normal configuration changed; replace only the allowlisted private data.
    // Do not apply a late first copy over adjustments made before it arrived.
    if(configKey===null&&dirty)throw Error('Private preferences were edited before the first copy completed.');
    values.set('amoled-ntp-shortcuts-v2',JSON.stringify(snapshot.shortcuts));
    values.set('ntp-am-settings-v1',JSON.stringify(snapshot.preferences));
    if(snapshot.wallpaper)values.set('ntp-am-wallpaper-v1',JSON.stringify(snapshot.wallpaper));else values.delete('ntp-am-wallpaper-v1');
    values.set('ntpure-menu-theme',snapshot.menuTheme==='light'?'light':'dark');
    values.set('ntpure-reduce-effects',String(snapshot.reduceVisualEffects===true));
    themes.clear();
    for(const theme of snapshot.themes)themes.set(theme.name,{name:theme.name,prefs:theme.prefs,wallpaper:theme.wallpaper?JSON.stringify(theme.wallpaper):null});
    values.set('ntpure-icon-cache-v2',JSON.stringify(snapshot.iconCache||{}));
    configKey=nextConfig;iconKey=nextIcons;dirty=false;notify();
   }else if(iconKey!==nextIcons){
    // Icon updates alone must not wipe private appearance/shortcut adjustments.
    let prior={};try{prior=JSON.parse(values.get('ntpure-icon-cache-v2')||'{}');}catch{}
    const merged={...prior,...snapshot.iconCache};
    const bounded=Object.create(null);let size=2,count=0;
    for(const [k,v] of Object.entries(merged).reverse()){const n=JSON.stringify(k).length+JSON.stringify(v).length+2;if(size+n>750000||count>=100)break;bounded[k]=v;size+=n;count++;}
    const value=JSON.stringify(bounded);
    values.set('ntpure-icon-cache-v2',value);iconKey=nextIcons;notify('ntpure-icon-cache-v2',null,value);
   }
   state='ready';message='';
  }catch(err){state=configKey?'ready':'unavailable';message=err.message||'Normal preferences could not be copied.';}
 }
 function request(){
  if(inFlight||document.hidden)return;
  inFlight=true;timer=setTimeout(()=>{inFlight=false;if(!configKey)state='unavailable';},12000);
  window.postMessage({type:'ntpure-private-sync-ready'},location.origin);
 }
 // Focus, visibility and back/forward cache restore are event-driven, not polling.
 // Coalesce a visibility/focus pair into one request.
 function foreground(){clearTimeout(requestTimer);if(!document.hidden)requestTimer=setTimeout(request,80);}
 window.addEventListener('message',receive);
 document.addEventListener('visibilitychange',foreground);
 window.addEventListener('focus',foreground);
 window.addEventListener('pageshow',e=>{if(e.persisted)foreground();});
 window.addEventListener('pagehide',()=>{clearTimeout(timer);clearTimeout(requestTimer);inFlight=false;});
 request();
})();
