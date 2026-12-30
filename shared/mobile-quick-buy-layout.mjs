// Keep the entire quick-buy panel (including colour row) inside the usable viewport.
export function quickBuyLayout(photo,viewport,mobile,colourRowHeight=0){
  const gutter=8;
  const visibleWidth=Math.max(0,viewport.width-2*gutter);
  const visibleHeight=Math.max(0,viewport.height-colourRowHeight-2*gutter);
  // A card in a two-column mobile grid is narrow; don't make its controls tiny too.
  const ideal=mobile?220:Math.min(220,Math.max(144,photo.width*.72));
  const width=Math.min(ideal,visibleWidth,visibleHeight);
  const clamp=(value,min,max)=>Math.max(min,Math.min(Math.max(min,max),value));
  const left=clamp(photo.left+(photo.width-width)/2,gutter,viewport.width-width-gutter);
  const top=clamp(photo.bottom-width*.84,gutter,viewport.height-width-colourRowHeight-gutter);
  return{width,left,top};
}
