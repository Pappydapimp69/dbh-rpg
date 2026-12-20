const assets = new Map();
const speciesSprites = {starforged:'vegeta',terran:'gohan',bioarc:'player',verdant:'Dende',majinite:'kais',android:'trunks',celestial:'corin'};
let direction = "south", moving = false, action = "", actionUntil = 0, actionStart = 0;
export function loadLegacyCharacter() {
  for (const name of new Set([...Object.values(speciesSprites),"radditz","bobcat","triceratops","rock","tree","orb","senzu"])) {
  const url = new URL("../assets/legacy/sprites/"+name, import.meta.url);
  const image = new Image();
  Promise.all([fetch(url.href+".json").then(r=>{if(!r.ok)throw Error("sprite");return r.json();}),new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url.href+".png";})]).then(([meta])=>{if(meta.width===32&&meta.height===32)assets.set(name,{image,states:new Map(meta.states.map(s=>[s.name,s]))});}).catch(()=>{});
  }
}
export function trackLegacyMovement(dx,dy) {
  moving=Boolean(dx||dy);
  if(moving)direction=Math.abs(dx)>Math.abs(dy)?(dx>0?"east":"west"):(dy>0?"south":"north");
}
export function legacyAction(name, dx=0, dy=0) {
  if(dx||dy) { trackLegacyMovement(dx,dy); moving=false; }
  action=name; actionStart=performance.now();
  const duration={punch:800,blast:1200,hit:300,transform:1600,revert:800};
  actionUntil=actionStart+(duration[name]||600);
}
export function drawLegacyCharacter(ctx,p,x,y,flying) {
  const asset=assets.get(speciesSprites[p.speciesId]);
  if(!asset)return false;
  const now=performance.now(), transformed=p.form!=="Base";
  const active=now<actionUntil;
  const actions={punch:transformed?"sspunch":"punch",blast:transformed?"sski":"norm ki",hit:"hit",transform:"SS",revert:"rev"};
  const name=active?actions[action]:flying?"fly":transformed?"super1":"norm";
  const state=asset.states.get(name)||asset.states.get("norm")||asset.states.values().next().value;
  if(!state)return false;
  const frame=active?Math.min(state.frames-1,Math.floor((now-actionStart)/(actionUntil-actionStart)*state.frames)):moving||flying?Math.floor(now/Math.max(100,(state.delay_ticks||1)*100))%state.frames:0;
  const tile=state.tiles.find(t=>t.frame===frame&&t.direction===direction)||state.tiles.find(t=>t.frame===frame);
  if(!tile||tile.x<0||tile.y<0||tile.x+32>asset.image.width||tile.y+32>asset.image.height)return false;
  ctx.drawImage(asset.image,tile.x,tile.y,32,32,x-16,y-24,32,32);
  return true;
}

export function drawLegacyEntity(ctx,name,x,y,pose="",facing="south",animate=false) {
 const asset=assets.get(name); if(!asset)return false;
 const state=asset.states.get(pose)||asset.states.get("norm")||asset.states.values().next().value;
 if(!state?.tiles?.length)return false;
 const frame=animate?Math.floor(performance.now()/Math.max(100,(state.delay_ticks||1)*100))%state.frames:0;
 const tile=state.tiles.find(t=>t.frame===frame&&t.direction===facing)||state.tiles.find(t=>t.frame===frame)||state.tiles[0];
 if(tile.x<0||tile.y<0||tile.x+32>asset.image.width||tile.y+32>asset.image.height)return false;
 ctx.drawImage(asset.image,tile.x,tile.y,32,32,x-16,y-24,32,32);return true;
}
