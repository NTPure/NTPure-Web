/* Local menu preference only — never changes the wallpaper or shortcut appearance. */
(()=>{
 'use strict';
 const root=document.documentElement,key='ntpure-rc36-rc2-device:ntpure-menu-theme',effectsKey='ntpure-rc36-rc2-device:ntpure-reduce-effects';
 if(root.dataset.ntpureMenuReady)return;
 root.dataset.ntpureMenuReady='true';
 document.addEventListener('pointerdown',()=>root.dataset.ntpurePointerInput='true',true);
 document.addEventListener('keydown',()=>delete root.dataset.ntpurePointerInput,true);
 const system=matchMedia('(prefers-color-scheme: light)');
 function read(){try{const mode=NTPureViewStore.storage.getItem(key);return ['system','light','dark'].includes(mode)?mode:'dark';}catch{return 'dark';}}
 function apply(){
  const mode=read(),theme=mode==='system'?(system.matches?'light':'dark'):mode;
  root.dataset.ntpureMenuMode=mode;root.dataset.ntpureMenuTheme=theme;
  let reduced=false;try{reduced=NTPureViewStore.storage.getItem(effectsKey)==='true';}catch{}
  root.dataset.ntpureReduceEffects=String(reduced);
  const toggle=document.getElementById('reduce-visual-effects');if(toggle)toggle.checked=reduced;
  for(const b of document.querySelectorAll('[data-menu-theme-choice]'))b.setAttribute('aria-pressed',String(b.dataset.menuThemeChoice===mode));
  // The extension observes these attributes and targets its own frame.
  // Avoid addressing a different installation's extension ID.
 }
 function mount(){
  const controls=document.getElementById('control-colours');
  if(controls){
   root.dataset.ntpureSettings='true';
   if(!document.getElementById('menu-theme-choice')){
    const row=document.createElement('div');row.id='menu-theme-choice';row.className='menu-theme-choice';
    row.innerHTML='<h2 id="menu-theme-label" data-ntp-i18n-text="ui.menu_appearance">Menu appearance</h2><div class="grid-choice" role="group" aria-labelledby="menu-theme-label"><button type="button" class="grid-choice-button" data-menu-theme-choice="system" data-ntp-i18n-text="ui.system">System</button><button type="button" class="grid-choice-button" data-menu-theme-choice="dark" data-ntp-i18n-text="ui.dark">Dark</button><button type="button" class="grid-choice-button" data-menu-theme-choice="light" data-ntp-i18n-text="ui.light">Light</button></div>';
    NTPureI18n.renderStatic(row);controls.append(row);
    row.addEventListener('click',event=>{
     const b=event.target.closest('[data-menu-theme-choice]');if(!b)return;
     try{if(NTPureViewStore.storage.getItem(key)!==b.dataset.menuThemeChoice)NTPureViewStore.storage.setItem(key,b.dataset.menuThemeChoice);apply();}catch{apply();document.getElementById('status')?.replaceChildren(NTPureI18n.t("ui.unable_to_save_menu_appearance"));}
    });
   }
   if(!document.getElementById('reduce-visual-effects')){
    const row=document.createElement('div');row.className='setting-row reduce-effects-row';
    row.innerHTML='<div><strong data-ntp-i18n-text="ui.reduce_visual_effects">Reduce visual effects</strong><small data-ntp-i18n-text="ui.solid_backdrops_flat_controls_and_reduced_motion">Solid backdrops, flat controls and reduced motion</small></div><label class="switch"><input id="reduce-visual-effects" type="checkbox" aria-label="Reduce visual effects" data-ntp-i18n-aria-label="ui.reduce_visual_effects"><span></span></label>';
    NTPureI18n.renderStatic(row);controls.append(row);
    row.querySelector('input').addEventListener('change',event=>{try{const value=String(event.target.checked);if(NTPureViewStore.storage.getItem(effectsKey)!==value)NTPureViewStore.storage.setItem(effectsKey,value);}catch{document.getElementById('status')?.replaceChildren(NTPureI18n.t("ui.unable_to_save_visual_effects_preference"));}apply();});
   }
  }
  apply();
  root.dataset.ntpureMenuBound="true";
 }
 apply();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 window.addEventListener('storage',e=>{if(e.key===key||e.key===effectsKey||e.key===null)apply();});
 window.addEventListener('ntpure-menu-theme-restored',apply);
 if(system.addEventListener)system.addEventListener('change',apply);else system.addListener?.(apply);
})();
