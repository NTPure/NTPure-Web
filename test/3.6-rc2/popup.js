"use strict";
const STORAGE_KEY = "ntpure-rc36-rc2-device:amoled-ntp-shortcuts-v2";
const SETTINGS_KEY = "ntpure-rc36-rc2-device:ntp-am-settings-v1";
const WALLPAPER_KEY = "ntpure-rc36-rc2-device:ntp-am-wallpaper-v1";
const TOTAL_SLOTS = 90;
const showClock = document.getElementById("show-clock");
const backupInput = document.getElementById("backup-file");
const status = document.getElementById("status");

function readPreferences() {
  return normalizeNtpPreferences({...initialNtpPreferences(NTPureViewStore.storage).prefs,...pendingPrefs});
}
// Coalesce range/color events to one write per animation frame; keep the latest
// draft available to controls and flush before export, hide or a discrete change.
let pendingPrefs={}, preferenceFrame=0;
function flushPreferences(){
  if(preferenceFrame)cancelAnimationFrame(preferenceFrame);preferenceFrame=0;
  const changes=pendingPrefs;pendingPrefs={};
  if(!Object.keys(changes).length)return true;
  try{
    const before=readPreferences(),next=normalizeNtpPreferences({...before,...changes});
    if(JSON.stringify(before)!==JSON.stringify(next))ntpWriteWithCacheRetry(NTPureViewStore.storage,SETTINGS_KEY,JSON.stringify(next));
    if(Object.keys(changes).some(k=>["layoutStyle","groups","gridColumns","gridRows","pageCount"].includes(k)))document.dispatchEvent(new Event("ntpure-import-preferences"));
    if(before.language!==next.language)window.dispatchEvent(new Event("ntpure-language-preference"));
    setStatus(()=>NTPureI18n.t("ui.display_preference_saved"));return true;
  }catch{
    syncAllPreferences();setStatus(()=>NTPureI18n.t("ui.unable_to_save_preference_free_browser_storage_and_try_again"),true);return false;
  }
}
function savePreference(key,value,continuous=false){
  pendingPrefs[key]=value;
  if(continuous){if(!preferenceFrame)preferenceFrame=requestAnimationFrame(flushPreferences);return true;}
  return flushPreferences();
}
window.addEventListener("pagehide",flushPreferences);
document.addEventListener("visibilitychange",()=>{if(document.hidden)flushPreferences();});
// Use the former page indicator space for all temporary confirmations.
let feedbackFade,feedbackEnd,feedbackText='';
function resetFeedback(){
  clearTimeout(feedbackFade);clearTimeout(feedbackEnd);
  status.classList.remove('fading');
  if(status.textContent===NTPureI18n.value(feedbackText))status.textContent='';
  feedbackText='';
}
function settingsFeedback(node,text,temporary=true){
  NTPureI18n.bind(node,'textContent',temporary?'':()=>NTPureI18n.message(NTPureI18n.value(text)));
  if(temporary&&NTPureI18n.value(text))setStatus(text);
}
function showFeedback(text,temporary){
  resetFeedback();
  NTPureI18n.bind(status,'textContent',text);
  if(!temporary||!NTPureI18n.value(text))return;
  feedbackText=text;
  feedbackFade=setTimeout(()=>{
    if(status.textContent===NTPureI18n.value(text))status.classList.add('fading');
  },2820);
  feedbackEnd=setTimeout(resetFeedback,3000);
}
function clearSettingsFeedback(){
  flushPreferences();
  resetFeedback();
}
document.addEventListener('ntpure-settings-leave',clearSettingsFeedback);
function setStatus(message, isError = false) {
  const recipe=()=>NTPureI18n.message(NTPureI18n.value(message));
  showFeedback(recipe,!isError);
  status.classList.toggle("error", isError);
  const general=document.getElementById("general-status");if(general){general.hidden=!isError;NTPureI18n.bind(general,"textContent",isError?recipe:"");}
}
showClock.checked = readPreferences().showClock;
function syncClockOptions(){document.getElementById('clock-options').hidden=!showClock.checked;}
showClock.addEventListener("change", () => {savePreference("showClock", showClock.checked);syncClockOptions();});
syncClockOptions();
const columnButtons = [...document.querySelectorAll("[data-columns]")];
function updateColumnButtons(value) {
  columnButtons.forEach(button => {
    const selected = Number(button.dataset.columns) === Number(value);
    button.setAttribute("aria-pressed", String(selected));
  });
}
const rowButtons = [...document.querySelectorAll('[data-rows]')];
function updateRowButtons(value) { rowButtons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rows)===Number(value)))); }
updateRowButtons(readPreferences().gridRows);
rowButtons.forEach(b=>b.addEventListener('click',()=>{const value=Number(b.dataset.rows);if(savePreference('gridRows',value))updateRowButtons(value);}));
const positionSlider=document.getElementById('grid-position');
const positionOutput=document.getElementById('grid-position-value');
function syncPosition(value){positionSlider.value=value;NTPureI18n.bind(positionOutput,"textContent",()=>(value===80?NTPureI18n.t("ui.bottom"):value<45?NTPureI18n.t("ui.higher"):NTPureI18n.t("ui.raised")));}
syncPosition(readPreferences().gridBottomPosition);
positionSlider.addEventListener('input',()=>{syncPosition(Number(positionSlider.value));savePreference('gridBottomPosition',Number(positionSlider.value),true);});
const iconSizeSelect = document.getElementById("icon-size");
const labelsToggle = document.getElementById("show-labels");
const iconStyleSelect = document.getElementById("icon-style");
iconStyleSelect.value = readPreferences().iconStyle;
iconStyleSelect.addEventListener("change", () => savePreference("iconStyle", iconStyleSelect.value));
updateColumnButtons(readPreferences().gridColumns);
function syncIconSize(value){iconSizeSelect.value=value;document.getElementById("icon-size-out").textContent=value+" px";}
syncIconSize(readPreferences().iconSize);
labelsToggle.checked = readPreferences().showLabels;
columnButtons.forEach(button => button.addEventListener("click", () => {
  const columns = Number(button.dataset.columns);
  if(savePreference("gridColumns", columns))updateColumnButtons(columns);
}));
iconSizeSelect.addEventListener("input", () => {const n=Number(iconSizeSelect.value);syncIconSize(n);savePreference("iconSize",n,true);});
labelsToggle.addEventListener("change", () => savePreference("showLabels", labelsToggle.checked));
function readSites(raw = NTPureViewStore.storage.getItem(STORAGE_KEY)) {
  if (raw === null) return Array(TOTAL_SLOTS).fill(null);
  // Only a missing key represents a fresh installation. Never export a failed read as an empty grid.
  try {
    const data = JSON.parse(raw);
    if (Array.isArray(data) && data.length >= 8 && data.length <= TOTAL_SLOTS) return data.concat(Array(TOTAL_SLOTS - data.length).fill(null));
  } catch {}
  throw Error("Existing shortcuts could not be read safely. Nothing changed.");
}
let backupBusy=false;
async function buildBackup() {
  const backup = { app: "NTPure", backupVersion: 3, exportedAt: new Date().toISOString(), shortcuts: readSites(), preferences: readPreferences(), menuTheme: document.documentElement.dataset.ntpureMenuMode||"dark", reduceVisualEffects: NTPureViewStore.storage.getItem("ntpure-rc36-rc2-device:ntpure-reduce-effects")==="true", wallpaper: JSON.parse(NTPureViewStore.storage.getItem(WALLPAPER_KEY) || "null") };
  backup.themes = await NTPureThemes.all();
  // Refuse oversized exports before building one large formatted JSON string.
  let estimate=0;
  for(const value of [backup.shortcuts,backup.preferences,backup.wallpaper,...backup.themes]){
    estimate+=JSON.stringify(value).length;
    if(estimate>NTPURE_MAX_BACKUP_BYTES)throw Error("Backup is too large. Remove unused saved themes before exporting.");
  }
  return backup;
}
function backupBlob(data){
 data.exportedAt=new Date().toISOString();
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
 if(blob.size>NTPURE_MAX_BACKUP_BYTES)throw Error('Backup is too large to restore safely. Remove unused saved themes before exporting.');
 return blob;
}
function backupName(){return 'NTPure-backup-'+new Date().toISOString().slice(0,10)+'.json';}
async function exportBackup() {
 if(backupBusy||NTPureThemes.busy||!flushPreferences())return;
 backupBusy=true;
 try{
  await NTPureShare.download(backupBlob(await buildBackup()),backupName());
  setStatus(()=>NTPureI18n.t("ui.backup_exported_keep_it_somewhere_safe"));
 }catch(err){setStatus(err.message||NTPureI18n.t("ui.unable_to_export_backup"),true);}
 finally{backupBusy=false;}
}
document.getElementById('export-backup').addEventListener('click',exportBackup);
document.getElementById('choose-backup').addEventListener('click',()=>{backupInput.value='';backupInput.click();});
function validateBackup(data) {
  if (!data || !["NTPure", "NTP-Am"].includes(data.app) || ![1,2,3].includes(data.backupVersion) || !Array.isArray(data.shortcuts) || (data.shortcuts.length<8||data.shortcuts.length>90)) throw new Error("This is not a valid NTPure or NTP-Am backup.");
  const validateSite = (site, allowFolder=true) => {
    if (site === null) return null;
    if(allowFolder && site?.type === "folder" && typeof site.name === "string" && Array.isArray(site.items) && site.items.length<=24 && site.items.every(x=>x && x.type!=="folder")) return {type:"folder",name:site.name.slice(0,512),...NTPureGroups.id(site),items:site.items.map(x=>validateSite(x,false))};
    if (!site || typeof site.name !== "string" || typeof site.url !== "string") throw new Error("The backup contains an invalid shortcut.");
    const url = new URL(site.url);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) throw new Error("The backup contains an invalid website address.");
    const custom = {};
    if (site.iconData !== undefined) {
      if (!ntpIsImageData(site.iconData,150000)) throw new Error("Invalid uploaded icon in backup.");
      custom.iconData = site.iconData;
    } else if (site.iconUrl !== undefined) {
      if (typeof site.iconUrl !== "string") throw new Error("Invalid icon URL in backup.");
      const imageUrl = new URL(site.iconUrl);
      if (imageUrl.protocol !== "https:") throw new Error("Icon URLs must use HTTPS.");
      custom.iconUrl = imageUrl.href;
    }
    return { name: site.name.slice(0, 512), url: url.href, ...custom, ...NTPureGroups.id(site), ...(["kiwi","google","website"].includes(site.iconSource)?{iconSource:site.iconSource}:{}), ...(/^#[0-9a-f]{6}$/i.test(site.tileColor||"")?{tileColor:site.tileColor}:{}) };
  };
  const shortcuts=data.shortcuts.map(x=>validateSite(x));
  while (shortcuts.length < TOTAL_SLOTS) shortcuts.push(null);
  const preferences = normalizeNtpPreferences(data.preferences);
  function validateWallpaper(w) {
    if(w==null)return null;
    if (typeof w !== 'object' || !ntpIsImageData(w.image) || !Number.isFinite(Number(w.darkness)) || Number(w.darkness)<0 || Number(w.darkness)>90) throw new Error('Invalid wallpaper in backup.');
    return {image:w.image,darkness:Number(w.darkness)};
  }
  const wallpaper=validateWallpaper(data.wallpaper);
  let themes;
  if(data.backupVersion===3){
    if(!Array.isArray(data.themes))throw Error("Invalid themes in backup.");
    const names=new Set();
    themes=data.themes.map(t=>{
      if(!t || typeof t.name!=="string" || !t.name.trim() || t.name.length>40 || names.has(t.name) || !t.prefs || typeof t.prefs!=="object" || Array.isArray(t.prefs))throw Error("Invalid saved theme in backup.");
      names.add(t.name);
      const prefs=normalizeNtpPreferences(t.prefs);
      const w=validateWallpaper(t.wallpaper===null?null:JSON.parse(t.wallpaper));
      return {name:t.name,prefs:Object.fromEntries(NTPureThemes.keys.map(k=>[k,prefs[k]])),wallpaper:w?JSON.stringify(w):null};
    });
  }
  return { shortcuts, preferences, wallpaper, themes };
}
// Decode sequentially (not all images in parallel) before replacing user data.
async function validateBackupImages(restored){
  const seen=new Set();
  async function image(data,maxPixels=NTPURE_MAX_IMAGE_PIXELS){
    if(!data)return;
    ntpCheckImageData(data,maxPixels);
    if(seen.has(data))return;seen.add(data);
    const img=new Image();
    try{
      img.src=data;
      await img.decode();
      if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>maxPixels)throw Error();
    }catch{throw Error("Backup contains an unreadable or oversized image.");}
    finally{img.removeAttribute("src");}
  }
  await image(restored.wallpaper?.image);
  for(const theme of restored.themes||[])await image(theme.wallpaper?JSON.parse(theme.wallpaper).image:null);
  for(const site of restored.shortcuts)for(const item of site?.type==="folder"?site.items:[site])await image(item?.iconData,NTPURE_MAX_ICON_PIXELS);
}
async function restoreBackupData(data,ask=true){
  if(data?.backupVersion===4)throw Error("This backup includes Recall. Open NTPure with a compatible extension in a normal tab to restore it.");
    const restored = validateBackup(data);
    await validateBackupImages(restored);
    if (ask && !await NTPureMenuDialog.confirm({title:()=>(NTPureI18n.t("ui.restore_this_ntpure_backup")),message:(()=>(restored.themes!==undefined?NTPureI18n.t("ui.restore_with_themes"):NTPureI18n.t("ui.restore_keep_themes"))),accept:()=>(NTPureI18n.t("ui.restore"))})) { setStatus(()=>NTPureI18n.t("ui.restore_cancelled")); return false; }
    const changes = [[STORAGE_KEY, JSON.stringify(restored.shortcuts)],
      [SETTINGS_KEY, JSON.stringify(restored.preferences)],
      [WALLPAPER_KEY, restored.wallpaper ? JSON.stringify(restored.wallpaper) : null]];
    if (["light","dark","system"].includes(data.menuTheme)) changes.push(["ntpure-rc36-rc2-device:ntpure-menu-theme", data.menuTheme]);
    if (typeof data.reduceVisualEffects === "boolean") changes.push(["ntpure-rc36-rc2-device:ntpure-reduce-effects", String(data.reduceVisualEffects)]);
    const previous=changes.map(([key])=>[key,NTPureViewStore.storage.getItem(key)]);
    commitNtpStorage(NTPureViewStore.storage, changes);
    if(restored.themes!==undefined){
      try{await NTPureThemes.replace(restored.themes);}catch(err){
        try{commitNtpStorage(NTPureViewStore.storage,previous);}catch{throw Error("Theme restore failed and settings rollback could not be completed.");}
        throw Error("Theme restore failed. Previous configuration restored.");
      }
      try{await NTPureThemes.refresh();}catch{}
    }
    window.dispatchEvent(new Event("ntpure-menu-theme-restored"));
    window.dispatchEvent(new Event("ntpure-language-preference"));
    showClock.checked = restored.preferences.showClock;
    updateColumnButtons(restored.preferences.gridColumns);
    updateRowButtons(restored.preferences.gridRows);
    syncPosition(restored.preferences.gridBottomPosition);
    syncIconSize(restored.preferences.iconSize);
    labelsToggle.checked = restored.preferences.showLabels;
    iconStyleSelect.value = restored.preferences.iconStyle;
    syncGlass(); syncAdvanced(); syncGroups(); window.dispatchEvent(new Event("ntpure-wallpaper-restored")); if(ask)setStatus(()=>NTPureI18n.t("ui.backup_restored_successfully"));
    return true;
}
backupInput.addEventListener("change", async () => {
  const file = backupInput.files && backupInput.files[0];
  if(!file||backupBusy||NTPureThemes.busy||!flushPreferences())return;
  backupBusy=true;
  try{
    if(file.size>NTPURE_MAX_BACKUP_BYTES)throw Error("Backup exceeds the 64 MiB safe import limit.");
    await restoreBackupData(JSON.parse(await file.text()));
  }catch(err){setStatus(err.message||NTPureI18n.t("ui.could_not_read_that_backup_file"),true);}
  finally{backupBusy=false;}
});
// A privileged extension frame handles the combined file. Only the normal
// website configuration is exchanged here, never the Recall section.
document.documentElement.dataset.ntpureBackupBridge='1';
window.addEventListener('message', async event=>{
  const frame=document.getElementById('ntpure-recall-backup');
  if(!frame||event.source!==frame.contentWindow||!event.origin.startsWith('chrome-extension://')||
     event.origin!=='chrome-extension://'+new URL(frame.src).host)return;
  const m=event.data;
  if(m?.type==='ntpure-backup-site-status'&&typeof m.message==='string'&&m.message.length<=500){setStatus(m.message,m.error===true);return;}
  if(!m||!['ntpure-backup-site-export','ntpure-backup-site-restore'].includes(m.type)||typeof m.id!=='string'||m.id.length>100)return;
  const reply=value=>event.source.postMessage({type:'ntpure-backup-site-result',id:m.id,...value},event.origin);
  if(backupBusy||NTPureThemes.busy||!flushPreferences()){reply({ok:false,error:'Settings are busy. Please try again.'});return;}
  backupBusy=true;
  try{
    if(m.type==='ntpure-backup-site-export')reply({ok:true,backup:await buildBackup()});
    else{
      await restoreBackupData(m.backup,false);
      reply({ok:true});
    }
  }catch(err){setStatus(err.message||NTPureI18n.t("ui.backup_failed"),true);reply({ok:false,error:err.message||'Backup failed.'});}
  finally{backupBusy=false;}
});
 
// Switch the parent New Tab Page into shortcut editing mode.
document.getElementById('edit-shortcuts').addEventListener('click', () => {
  if (window.parent !== window) {
    window.parent.postMessage({type:'ntpam-edit-shortcuts'}, location.origin);
    clearSettingsFeedback();
  } else {
    setStatus(()=>NTPureI18n.t("ui.open_settings_from_the_new_tab_page_to_organise_shortcuts"), true);
  }
});

function syncAdvanced(){const prefs=readPreferences(); for(const key of ["pageCount", "gapX", "gapY", "clockSize", "backgroundColor", "clockColor"]){const el=document.getElementById(key);el.value=prefs[key];const out=document.getElementById(key+"-out");if(out)out.textContent=el.value;}syncClockOptions();syncCog();}
syncAdvanced();
for(const key of ["pageCount", "gapX", "gapY", "clockSize", "backgroundColor", "clockColor"]){const el=document.getElementById(key);el.addEventListener("input",()=>{const out=document.getElementById(key+"-out");if(out)out.textContent=el.value;savePreference(key,el.type==="range"?Number(el.value):el.value,true);});}

document.getElementById("adjust-wallpaper").onclick=()=>{if(parent!==window)parent.postMessage({type:"ntpure-adjust-wallpaper"},location.origin);else setStatus(()=>NTPureI18n.t("ui.open_settings_from_your_new_tab_page_to_adjust_wallpaper"));};

function syncGlass(){const p=readPreferences();document.getElementById('glass-controls').hidden=p.iconStyle!=='glass';document.getElementById('glassSmoke').value=p.glassSmoke;document.getElementById('glassSmoke-out').textContent=p.glassSmoke+'%';document.getElementById('glassShine').value=p.glassShine;const hex=document.getElementById('glassShineHex');hex.value=p.glassShine.toUpperCase();hex.removeAttribute('aria-invalid');}
iconStyleSelect.addEventListener('change',syncGlass);syncGlass();
for(const key of ['glassSmoke','glassShine'])document.getElementById(key).addEventListener('input',e=>{savePreference(key,key==='glassSmoke'?Number(e.target.value):e.target.value,true);syncGlass();});

const glassHex = document.getElementById('glassShineHex');
function applyGlassHex(){
  const value=glassHex.value.trim();
  if(!/^#?[0-9a-f]{6}$/i.test(value)){glassHex.setAttribute('aria-invalid','true');return false;}
  const colour=('#'+value.replace(/^#/,'')).toLowerCase();
  glassHex.removeAttribute('aria-invalid');
  document.getElementById('glassShine').value=colour;
  if(readPreferences().glassShine.toLowerCase()!==colour)savePreference('glassShine',colour);
  return true;
}
glassHex.addEventListener('input',applyGlassHex);
glassHex.addEventListener('blur',()=>{applyGlassHex();syncGlass();});
glassHex.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();glassHex.blur();}});

function syncCog(){const prefs=readPreferences();document.getElementById('cogSize').value=prefs.cogSize;document.getElementById('cogSize-out').textContent=prefs.cogSize+' px';const colour=prefs.cogColor;document.getElementById('cogColor').value=colour;const hex=document.getElementById('cogColorHex');hex.value=colour.toUpperCase();hex.removeAttribute('aria-invalid');}
document.getElementById('cogColor').addEventListener('input',e=>{savePreference('cogColor',e.target.value,true);syncCog();});
const cogHex=document.getElementById('cogColorHex');
function applyCogHex(){const value=cogHex.value.trim();if(!/^#?[0-9a-f]{6}$/i.test(value)){cogHex.setAttribute('aria-invalid','true');return false;}const colour=('#'+value.replace(/^#/,'')).toLowerCase();if(readPreferences().cogColor.toLowerCase()!==colour)savePreference('cogColor',colour);syncCog();return true;}
cogHex.addEventListener('input',()=>{if(/^#?[0-9a-f]{6}$/i.test(cogHex.value.trim()))applyCogHex();else cogHex.removeAttribute('aria-invalid');});
cogHex.addEventListener('change',applyCogHex);cogHex.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(applyCogHex())cogHex.blur();}});

document.getElementById('cogSize').addEventListener('input',e=>{const n=Number(e.target.value);document.getElementById('cogSize-out').textContent=n+' px';savePreference('cogSize',n,true);});

const layoutButtons=[...document.querySelectorAll("[data-layout]")];
const groupList=document.getElementById("group-list");
const newGroup=document.getElementById("new-group-name");
const addGroup=document.getElementById("add-group");
function syncGroups(){
  const prefs=readPreferences(), grouped=prefs.layoutStyle==="grouped";
  layoutButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.layout===prefs.layoutStyle)));
  document.getElementById("group-options").hidden=!grouped;
  document.getElementById("standard-layout-controls").hidden=grouped;
  document.getElementById("standard-layout-hint").hidden=grouped;
  groupList.replaceChildren();
  const groups=prefs.groups;
  const general=document.createElement("p");NTPureI18n.bind(general,"textContent",()=>(NTPureI18n.t("ui.general_default_group")));groupList.append(general);
  groups.forEach((g,i)=>{
    const row=document.createElement("div");row.className="group-setting-row";
    const name=document.createElement("input");name.value=g.name;name.maxLength=30;NTPureI18n.bind(name,"@aria-label",()=>(NTPureI18n.t("ui.group_name_accessible",{name:g.name})));
    name.onchange=()=>{const next=readPreferences().groups;const item=next.find(x=>x.id===g.id);if(item&&name.value.trim()){item.name=name.value.trim();savePreference("groups",next);}syncGroups();};
    row.append(name);
    function button(label,aria,disabled,fn){const b=document.createElement("button");b.type="button";b.className="grid-choice-button";b.textContent=label;NTPureI18n.bind(b,"@aria-label",aria);b.disabled=disabled;b.onclick=fn;row.append(b);}
    function move(delta){const next=readPreferences().groups,k=next.findIndex(x=>x.id===g.id);if(k<0||!next[k+delta])return;[next[k],next[k+delta]]=[next[k+delta],next[k]];savePreference("groups",next);syncGroups();}
    button("↑",()=>NTPureI18n.t("ui.group_move_up",{name:g.name}),i===0,()=>move(-1));
    button("↓",()=>NTPureI18n.t("ui.group_move_down",{name:g.name}),i===groups.length-1,()=>move(1));
    button("×",()=>NTPureI18n.t("ui.remove_group_accessible",{name:g.name}),false,async()=>{if(!await NTPureMenuDialog.confirm({title:()=>(NTPureI18n.t("ui.remove_group")),message:()=>(NTPureI18n.t("ui.remove_group_confirmation",{name:g.name})),accept:()=>(NTPureI18n.t("ui.remove")),destructive:true}))return;savePreference("groups",readPreferences().groups.filter(x=>x.id!==g.id));syncGroups();});
    groupList.append(row);
  });
  addGroup.disabled=groups.length>=NTPureGroups.max-1;
}
layoutButtons.forEach(b=>b.onclick=()=>{savePreference("layoutStyle",b.dataset.layout);syncGroups();});
addGroup.onclick=()=>{const groups=readPreferences().groups,draft=NTPureGroups.draft(newGroup.value,groups);if(!draft)return;groups.push(draft);savePreference("groups",groups);newGroup.value="";syncGroups();};
newGroup.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addGroup.click();}});
syncGroups();
function syncAllPreferences(){
  const p=readPreferences();
  showClock.checked=p.showClock;updateColumnButtons(p.gridColumns);updateRowButtons(p.gridRows);
  syncPosition(p.gridBottomPosition);syncIconSize(p.iconSize);labelsToggle.checked=p.showLabels;
  iconStyleSelect.value=p.iconStyle;syncGlass();syncAdvanced();syncGroups();
}
window.addEventListener("storage",e=>{
  if(e.key===SETTINGS_KEY&&e.oldValue&&e.newValue)try{
    const previous=normalizeNtpPreferences(JSON.parse(e.oldValue)),next=normalizeNtpPreferences(JSON.parse(e.newValue));
    if(previous.language!==next.language&&JSON.stringify({...previous,language:"auto"})===JSON.stringify({...next,language:"auto"}))return;
  }catch{}
  if(e.key===SETTINGS_KEY||e.key===null)syncAllPreferences();
  if(e.key===SETTINGS_KEY||e.key===STORAGE_KEY||e.key===null)document.dispatchEvent(new Event("ntpure-import-preferences"));
});
document.addEventListener("change",e=>{if(e.target.matches?.('input[type="range"],input[type="color"]'))flushPreferences();});

// Language follows the same committed preference transaction as other settings.
const languageSelect=document.getElementById("language-select");
if(languageSelect){
 const languagePicker=NTPureMenuDialog.picker(languageSelect);
 function syncLanguage(){languageSelect.value=readPreferences().language;languagePicker.sync();}
 syncLanguage();
 languageSelect.addEventListener("change",()=>{
   if(!NTPureViewStore.privateView)savePreference("language",languageSelect.value);
   syncLanguage();
 });
 window.addEventListener("storage",e=>{if(e.key===SETTINGS_KEY||e.key===null)syncLanguage();});
 window.addEventListener("ntpure-language-preference",syncLanguage);
 if(NTPureViewStore.privateView)document.getElementById("language-choice").hidden=true;
}
document.addEventListener("ntpure-language-changed",()=>syncPosition(readPreferences().gridBottomPosition));

// Only publish readiness after all core Settings handlers are installed.
document.documentElement.dataset.ntpurePreferencesBound="true";

/* Extension update notice: use only the published-version metadata, never the
   web application version. No network check, polling or private data access. */
(()=>{
 const root=document.documentElement,box=document.getElementById('extension-update-notice');
 if(!box||NTPureViewStore.privateView||root.dataset.ntpurePrivate==='true')return;
 const officialId='kalebconapppcieophekdlabfacbjfid';
 const dismissalKey='ntpure-rc36-rc2-device:ntpure-dismissed-extension-release';
 const versionParts=value=>{
  if(typeof value!=='string'||value!==value.trim()||! /^(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){0,3}$/.test(value))return null;
  const parts=value.split('.').map(Number);
  if(parts.some(n=>n>65535)||!parts.some(Boolean))return null;
  while(parts.length<4)parts.push(0);
  return parts;
 };
 const compare=(a,b)=>{
  for(let i=0;i<4;i++)if(a[i]!==b[i])return a[i]-b[i];
  return 0;
 };
 const available=document.querySelector('meta[name="ntpure-published-extension"]')?.content;
 const latest=versionParts(available);
 if(!latest)return;
 const release=latest.join('.');
 const footer=document.querySelector('footer'),versions=document.getElementById('extension-update-versions');
 const store=document.getElementById('extension-update-store'),crx=document.getElementById('extension-update-crx');
 const help=document.getElementById('extension-update-legacy-help'),dismiss=document.getElementById('extension-update-dismiss');
 let legacyId=null,dismissed=false,shown=null;
 const readDismissal=()=>{try{return NTPureViewStore.storage.getItem(dismissalKey)===release;}catch{return false;}};
 function installed(){
  if(root.dataset.ntpureFeaturesBound!=='1')return null;
  const {ntpureInstalledVersion:version,ntpureInstalledExtensionId:id}=root.dataset;
  // An explicit but incomplete/invalid bridge must never fall back to old text.
  if(version!==undefined||id!==undefined)return id===officialId&&versionParts(version)?{version,id}:null;
  // Legacy 3.5.4 writes this exact English suffix. A default/equal-version
  // footer is not evidence of the installed version.
  const web=document.querySelector('meta[name="application-version"]')?.content;
  const text=footer?.querySelector('span')?.textContent.trim()||'';
  const match=/^Version ([\d.]+) · Extension ([\d.]+)$/.exec(text);
  if(!match||!versionParts(web)||match[1]!==web||!versionParts(match[2])||legacyId&&legacyId!==officialId)return null;
  return {version:match[2],id:legacyId};
 }
 function refresh(){
  if(root.dataset.ntpurePrivate==='true'||NTPureViewStore.privateView||dismissed||readDismissal()){box.hidden=true;return;}
  const current=installed(),parts=versionParts(current?.version);
  if(!parts||compare(parts,latest)>=0){box.hidden=true;shown=null;return;}
  const verified=current.id===officialId;
  // An old independently signed installation might have identical footer text.
  // Keep official update destinations inaccessible until its identity is known.
  store.hidden=crx.hidden=!verified;help.hidden=verified;
  if(shown!==current.version){
   const installedVersion=current.version;
   NTPureI18n.bind(versions,'textContent',()=>NTPureI18n.t('ui.extension_update_versions',{installed:installedVersion,available}));
   shown=installedVersion;
  }
  box.hidden=false;
 }
 function verifyLegacy(event){
  if(root.dataset.ntpureInstalledVersion!==undefined||root.dataset.ntpureFeaturesBound!=='1')return;
  const routes={
   'ntpure-backup-ready':['#ntpure-recall-backup','/backup.html'],
   'ntpure-bookmarks-ready':['#ntpure-bookmark-frame','/bookmarks.html'],
   'ntpure-theme-ready':['#ntpure-optional-features iframe','/dashboard.html']
  };
  const route=routes[event.data?.type];
  if(!Array.isArray(route))return;
  const frame=document.querySelector(route[0]);
  if(!frame||event.source!==frame.contentWindow)return;
  try{
   const url=new URL(frame.getAttribute('src'));
   const match=/^chrome-extension:\/\/([a-p]{32})$/.exec(event.origin);
   if(!match||url.protocol!=='chrome-extension:'||url.hostname!==match[1]||url.pathname!==route[1])return;
   legacyId=match[1];refresh();
  }catch{}
 }
 dismiss.addEventListener('click',()=>{
  if(box.hidden||root.dataset.ntpurePrivate==='true'||NTPureViewStore.privateView)return;
  dismissed=true;
  try{NTPureViewStore.storage.setItem(dismissalKey,release);}catch{}
  box.hidden=true;
 });
 // One targeted observer catches the late legacy footer / version bridge.
 // It does not observe the notice, the document subtree, or any user data.
 const observer=new MutationObserver(refresh);
 observer.observe(root,{attributes:true,attributeFilter:['data-ntpure-features-bound','data-ntpure-installed-version','data-ntpure-installed-extension-id','data-ntpure-private']});
 if(footer)observer.observe(footer,{childList:true,characterData:true,subtree:true});
 window.addEventListener('message',verifyLegacy);
 document.addEventListener('ntpure-settings-enter',refresh);
 window.addEventListener('storage',event=>{if(event.key===dismissalKey||event.key===null)refresh();});
 window.addEventListener('pagehide',event=>{if(!event.persisted){observer.disconnect();window.removeEventListener('message',verifyLegacy);}});
 refresh();
})();
