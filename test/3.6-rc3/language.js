/* Website-owned language selection. Normal preferences stay in the existing
   store; private preferences are read only from the private mirror. */
(()=>{
 "use strict";
 const key="ntpure-rc36-rc2-device:ntp-am-settings-v1",i=NTPureI18n;
 let applied=null,pending;
 document.documentElement.dataset.ntpureLanguageSupported="1";
 const selection=()=>{try{return normalizeNtpPreferences(JSON.parse(NTPureViewStore.storage.getItem(key)||"{}")).language;}catch{return "auto";}};
 const preferred=()=>navigator.languages?.length?[...navigator.languages]:[navigator.language];
 async function load(locale){
  const response=await fetch(new URL("locales/"+locale+".json?v=36-rc2",location.href),{credentials:"same-origin"});
  if(!response.ok)throw Error("Locale unavailable");
  return response.json();
 }
 function apply(){
  const selected=selection(),languages=preferred(),wanted=i.resolveLocale(selected,languages);
  if(applied===wanted&&(pending||i.locale===wanted))return pending;
  applied=wanted;
  const task=i.setLanguage(selected,languages,load,document).then(result=>{
  if(result.stale)return;
  // Confirmations from Settings can be mounted in its same-origin parent.
  try{if(window.frameElement?.ownerDocument)i.refreshBindings(window.frameElement.ownerDocument);}catch{}
  document.dispatchEvent(new Event("ntpure-language-changed"));
  });
  pending=task;task.finally(()=>{if(pending===task)pending=null;});return task;
 }
 window.addEventListener("storage",e=>{if(e.key===key||e.key===null)apply();});
 window.addEventListener("ntpure-language-preference",apply);
 window.addEventListener("ntpure-private-sync",apply);
 window.addEventListener("languagechange",apply);
 window.addEventListener("pageshow",e=>{if(e.persisted)apply();});
 globalThis.NTPureLanguage={selection,apply};
 apply();
})();
