let asset;
let direction = "south", moving = false, action = "", actionUntil = 0;
export function loadLegacyCharacter() {
  const url = new URL("../assets/legacy/sprites/vegeta", import.meta.url);
  const image = new Image();
  Promise.all([fetch(url.href+".json").then(r=>{if(!r.ok)throw Error("sprite");return r.json();}),new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url.href+".png";})]).then(([meta])=>{if(meta.width===32&&meta.height===32)asset={image,states:new Map(meta.states.map(s=>[s.name,s]))};}).catch(()=>{});
}
export function trackLegacyMovement(dx,dy) {
  moving=Boolean(dx||dy);
  if(moving)direction=Math.abs(dx)>Math.abs(dy)?(dx>0?"east":"west"):(dy>0?"south":"north");
}
export function legacyAction(name) {action=name;actionUntil=performance.now()+600;}
export function drawLegacyCharacter(ctx,p,x,y,flying) {
  if(!asset||p.speciesId!=="starforged")return false;
  const now=performance.now(), transformed=p.form!=="Base";
  const active=now<actionUntil;
  const name=active?(action==="punch"?(transformed?"sspunch":"punch"):(transformed?"sski":"norm ki")):flying?"fly":transformed?"super1":"norm";
  const state=asset.states.get(name)||asset.states.get("norm");
  if(!state)return false;
  const frame=active||moving||flying?Math.floor(now/Math.max(100,(state.delay_ticks||1)*100))%state.frames:0;
  const tile=state.tiles.find(t=>t.frame===frame&&t.direction===direction)||state.tiles.find(t=>t.frame===frame);
  if(!tile||tile.x<0||tile.y<0||tile.x+32>asset.image.width||tile.y+32>asset.image.height)return false;
  ctx.drawImage(asset.image,tile.x,tile.y,32,32,x-16,y-24,32,32);
  return true;
}
