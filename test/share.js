/* Local sharing, used by both hosted and extension-owned controls. */
let ntpurePendingShare=null,ntpureShareEpoch=0;
function ntpureDownload(blob,name){
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=name;document.body.append(link);
 try{link.click();}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return 'downloaded';
}
function ntpureShareChoice(message,choices){
 return new Promise(resolve=>{
  ntpurePendingShare?.();
  const box=document.createElement('div');box.className='ntpure-share-choice';box.setAttribute('role','group');box.setAttribute('aria-label','Backup sharing');
  const hint=document.createElement('p');hint.textContent=message;box.append(hint);
  const row=document.createElement('div');row.className='ntpure-share-buttons';box.append(row);
  const anchor=document.querySelector('.backup-actions');
  let done=false;
  const finish=value=>{if(done)return;done=true;ntpurePendingShare=null;box.remove();resolve(value);};
  ntpurePendingShare=()=>finish('cancelled');
  for(const [label,action] of [...choices,['Cancel',()=>finish('cancelled')]]){
   const button=document.createElement('button');button.type='button';button.textContent=label;
   button.addEventListener('click',e=>{if(!e.isTrusted||done)return;try{action(finish);}catch{finish('cancelled');}});row.append(button);
  }
  (anchor?.parentNode||document.body).insertBefore(box,anchor?.nextSibling||null);
  box.querySelector('button')?.focus({preventScroll:true});
  box.closest('section')?.dispatchEvent(new Event('ntpure-reveal-expanded',{bubbles:true}));
 });
}
globalThis.NTPureShare=Object.freeze({
 cancelPending(){ntpureShareEpoch++;ntpurePendingShare?.();},
 async url(url,title){
  if(typeof navigator.share==='function'){
   try{await navigator.share({url,title});return 'shared';}
   catch(error){if(error?.name==='AbortError')return 'cancelled';}
  }
  try{await navigator.clipboard.writeText(url);return 'copied';}catch{}
  const focus=document.activeElement,field=document.createElement('textarea');
  field.value=url;field.readOnly=true;field.style.cssText='position:fixed;left:-9999px;top:0';
  // Keep the temporary control inside the active dialog if the page uses inert layers.
  (focus?.closest('[role=dialog]')||document.body).append(field);
  try{field.select();if(document.execCommand('copy'))return 'copied';}catch{}
  finally{field.remove();focus?.focus({preventScroll:true});}
  throw Error('Sharing and clipboard access are unavailable.');
 },
 async file(blob,name,share){
  if(!share)return ntpureDownload(blob,name);
  const epoch=ntpureShareEpoch,active=()=>epoch===ntpureShareEpoch;
  const fallback=()=>!active()?'cancelled':ntpureShareChoice('Native file sharing is unavailable in this browser or context. Download the backup instead?',[['Download',finish=>finish(ntpureDownload(blob,name))]]);
  let data;
  try{
   data={files:[new File([blob],name,{type:blob.type})]};
   if(typeof navigator.share!=='function'||typeof navigator.canShare!=='function'||!navigator.canShare(data))return fallback();
  }catch{return fallback();}
  const tryShare=async()=>{
   try{await navigator.share(data);return 'shared';}
   catch(error){return error?.name==='AbortError'?'cancelled':'unavailable';}
  };
  // A backup may take long enough to exhaust transient activation. Give the
  // user a fresh gesture rather than silently downloading.
  const fresh=()=>ntpureShareChoice('Backup ready. Tap Share to open the share sheet.',[['Share',finish=>{const result=tryShare();finish(result);} ]]);
  const needsGesture=navigator.userActivation?.isActive===false;
  let result=needsGesture?await fresh():await tryShare();
  if(!active())return 'cancelled';
  if(result==='unavailable'&&!needsGesture&&navigator.userActivation?.isActive===false)result=await fresh();
  if(!active())return 'cancelled';
  return result==='unavailable'?fallback():result;
 }
});
window.addEventListener('pagehide',()=>NTPureShare.cancelPending());
document.addEventListener('ntpure-settings-leave',()=>NTPureShare.cancelPending());
