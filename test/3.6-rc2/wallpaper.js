'use strict';
(() => {
const KEY='ntpure-rc36-rc2-device:ntp-am-wallpaper-v1';
const fileInput=document.getElementById('wallpaper-file');
const remove=document.getElementById('remove-wallpaper');
const status=document.getElementById('wallpaper-status');
function syncWallpaper(){
 let hasImage=false;
 try{const stored=JSON.parse(NTPureViewStore.storage.getItem(KEY));hasImage=typeof stored?.image==='string'&&!!stored.image;}catch{}
 document.getElementById("adjust-wallpaper").disabled=!hasImage;
}
function removeWallpaper(){
 if(!flushPreferences())return;
 try{
  const storage=NTPureViewStore.storage;
  const prefs={...readPreferences(),backgroundColor:'#000000'};
  commitNtpStorage(storage,[[KEY,null],[SETTINGS_KEY,JSON.stringify(prefs)]]);
  document.getElementById('backgroundColor').value=prefs.backgroundColor;
  syncWallpaper();
  window.parent.postMessage({type:'ntpam-wallpaper-updated'},location.origin);
  settingsFeedback(status,NTPureI18n.t("ui.background_saved"));
 }catch{NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.unable_to_set_amoled_black")));}
}
function openAdjustment(image){if(parent!==window){parent.postMessage({type:"ntpure-preview-wallpaper",image},location.origin);return true;}NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.open_settings_from_your_new_tab_page_to_preview_and_save_wallpaper")));return false;}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='ntpure-wallpaper-result')return;
 syncWallpaper();settingsFeedback(status,e.data.status==='saved'?NTPureI18n.t("ui.wallpaper_saved"):e.data.status==='cancelled'?NTPureI18n.t("ui.wallpaper_change_cancelled"):NTPureI18n.t("ui.unable_to_preview_this_wallpaper"),e.data.status!=='error');
});
window.addEventListener("ntpure-wallpaper-restored",syncWallpaper);
window.addEventListener("storage",e=>{if(e.key===KEY||e.key===null)syncWallpaper();});
// Preserve original image bytes when storage permits; resize larger images only if needed.
fileInput.addEventListener('change',async()=>{
 const file=fileInput.files?.[0];
 fileInput.value="";
 if(!file){NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.no_image_selected")));return;}
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)){
  NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.choose_a_jpg_png_or_webp_image")));return;
 }
 if(file.size>Math.floor(NTPURE_MAX_IMAGE_CHARS*3/4)-32){NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.choose_an_image_smaller_than_24_mb")));return;}
 NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.reading_original_photo_without_canvas")));
 try{
  await ntpCheckImageFile(file);
  const data=await new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>resolve(reader.result);
   reader.onerror=()=>reject(new Error('Could not read selected photo.'));
   reader.readAsDataURL(file);
  });
  if(!ntpIsImageData(data))throw Error('Invalid image data.');
  // The parent decodes once inside the editor, reports failure and never
  // commits an image that cannot be displayed. Avoid a second large bitmap here.
  // Keep the original in memory until the editor explicitly saves.
  if(openAdjustment(data))NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.previewing_wallpaper")));

 }catch(e){NTPureI18n.bind(status,"textContent",()=>(NTPureI18n.t("ui.wallpaper_upload_failed",{error:NTPureI18n.message(e?.message||"Unable to read this photo.")})));}
});
remove.addEventListener('click',removeWallpaper);
syncWallpaper();
document.documentElement.dataset.ntpureWallpaperBound="true";
})();
