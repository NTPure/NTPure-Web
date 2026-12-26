/* Local sharing, used by both hosted and extension-owned controls. */
function ntpureDownload(blob,name){
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=name;document.body.append(link);
 try{link.click();}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return 'downloaded';
}
globalThis.NTPureShare=Object.freeze({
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
 // Prepare only while the Backup section is active. Invalidations discard
 // stale objects immediately; an in-flight read is allowed to settle, then ignored.
 stage(read,onState){
  let active=false,version=0,value=null,loading=false,scheduled=0,error=null;
  const report=()=>onState({ready:!!value,loading,error});
  const refresh=async()=>{
   scheduled=0;if(!active||loading)return;
   const ticket=version;loading=true;error=null;report();
   try{const result=await read();if(active&&ticket===version)value=result;}
   catch(e){if(active&&ticket===version)error=e.message||'Backup preparation failed.';}
   finally{loading=false;report();if(active&&ticket!==version)schedule();}
  };
  function schedule(){clearTimeout(scheduled);if(active&&!loading)scheduled=setTimeout(refresh,80);}
  return {
   open(){if(active)return;active=true;version++;value=null;error=null;schedule();report();},
   invalidate(){if(!active)return;version++;value=null;error=null;schedule();report();},
   close(){active=false;version++;value=null;error=null;clearTimeout(scheduled);scheduled=0;report();},
   take(){const result=value;value=null;report();return result;}
  };
 },
 async file(blob,name,share){
  if(!share)return ntpureDownload(blob,name);
  const policy=document.permissionsPolicy||document.featurePolicy;
  if(policy?.allowsFeature&&!policy.allowsFeature('web-share'))throw Error('This browser blocks file sharing in the current frame (Web Share permissions policy). No backup was downloaded.');
  if(typeof navigator.share!=='function'||typeof navigator.canShare!=='function')throw Error('Native file sharing is not available in this browser. Use Export if you want to save a backup.');
  // The owner approved a .txt filename for sharing because Chromium blocks
  // JSON filenames in its Web Share file allowlist. The JSON bytes are unchanged.
  const data={files:[new File([blob],name.replace(/\.json$/i,'.txt'),{type:'text/plain'})]};
  if(!navigator.canShare(data))throw Error('This browser cannot share the backup file. Use Export if you want to save a backup.');
  if(navigator.userActivation?.isActive===false)throw Error('The browser did not retain the Share gesture. No backup was downloaded.');
  try{
   // Invoked directly from the original click, before any await or postMessage.
   await navigator.share(data);return 'shared';
  }catch(error){
   if(error?.name==='AbortError')return 'cancelled';
   throw Error('Native file sharing failed'+(error?.name?' ('+error.name+')':'')+'. No backup was downloaded. Use Export to save a copy.');
  }
 }
});
