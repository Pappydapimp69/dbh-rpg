export interface Level {x:number;y:number;z:number;width:number;height:number;rows:string[][]}
export interface WorldData {dictionary:Record<string,string>;levels:Level[]}
export interface Terrain {density:number;icon?:string;icon_state?:string;layer?:number}
export type Position={x:number;y:number;z:number};
export class Grid {
 constructor(public data:WorldData,public terrain:Record<string,Terrain>){}
 atoms(p:Position):string[]{const l=this.data.levels.find(l=>l.z===p.z);if(!l)return [];const key=l.rows[l.height-1-(p.y-l.y)]?.[p.x-l.x];return key?this.data.dictionary[key].split(",").map(a=>a.trim()):[];}
 blocked(p:Position){const a=this.atoms(p);return !a.length||a.some(v=>v.startsWith("/turf/")&&this.terrain[v.slice(6)]?.density===1);}
 move(p:Position,dx:number,dy:number):Position{if(!Number.isInteger(dx)||!Number.isInteger(dy)||Math.abs(dx)>1||Math.abs(dy)>1)return p;const q={x:p.x+dx,y:p.y+dy,z:p.z};return this.blocked(q)?p:q;}
 placements(){const result:{type:string;position:Position}[]=[];for(const l of this.data.levels)for(let r=0;r<l.height;r++)for(let c=0;c<l.width;c++){const position={x:l.x+c,y:l.y+l.height-1-r,z:l.z};for(const a of this.atoms(position))if(a.startsWith("/mob/")||a.startsWith("/obj/"))result.push({type:a,position});}return result;}
}
