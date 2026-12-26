/* Scroll only the existing menu viewport, and only after a user expansion. */
globalThis.NTPureReveal=(element,heading=element?.firstElementChild,viewport=null)=>{
 if(!element||!heading||!element.isConnected)return;
 requestAnimationFrame(()=>{
  if(!element.isConnected||!element.getClientRects().length||element.closest('[hidden]'))return;
  const scroller=viewport||document.scrollingElement;
  if(!scroller)return;
  const documentScroll=scroller===document.scrollingElement;
  const bounds=documentScroll?{top:0,bottom:document.documentElement.clientHeight}:scroller.getBoundingClientRect();
  const sticky=documentScroll?document.querySelector('.recall-header-bar'):null;
  const top=Math.max(bounds.top,sticky&&getComputedStyle(sticky).position==='sticky'?sticky.getBoundingClientRect().bottom:bounds.top)+4;
  const bottom=bounds.bottom-4,box=element.getBoundingClientRect(),head=heading.getBoundingClientRect();
  if(box.bottom<=bottom||head.bottom<top||head.top>bottom)return;
  const delta=Math.min(box.bottom-bottom,Math.max(0,head.top-top));
  if(delta<=0)return;
  const reduced=document.documentElement.dataset.ntpureReduceEffects==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  scroller.scrollBy({top:delta,behavior:reduced?'instant':'smooth'});
 });
};
