import type {Mob} from "./combat.js";
import {dmRound} from "../compat/math.js";
export interface Fighter extends Mob {ss:number;uss:number;kaio:number;rage:number;sword:number;no:number;tfm:number;pup:number;ss1:number}
const keys=["Str","Def","MaxPl","KIA"] as const;
function scale(a:Fighter,f:number,round=false){for(const k of keys)a[k]=round?dmRound(a[k]*f):a[k]*f;}
export function kaioken(a:Fighter){if(a.ss!==0)return false;if(a.kaio===0){scale(a,2);a.kaio=1;}else if(a.kaio===1){scale(a,.5,true);a.kaio=0;a.Pl=Math.min(a.Pl,a.MaxPl);}else return false;return true;}
export function ascend(a:Fighter,ultimate=false){if(![0,1].includes(a.no)||a.kaio!==0||a.ss!==0||a.sword!==0||a.Pl<10||(ultimate?a.uss!==0:a.rage!==0))return false;scale(a,4);if(ultimate){a.Str*=2;a.uss=1;}if(!ultimate||a.no===0)a.ss1=1;a.ss=1;return true;}
export function masteryDrain(tfm:number){return tfm===100?0:tfm<100?10-Math.max(0,Math.floor(tfm/10)):null;}
export function chargeIncrement(previous:number,ss:number){return dmRound(previous*(ss===1?1.2:1.5));}
export function chargeInitial(ss:number){return ss===1?10:1;}
export function rageToggle(a:Fighter,pride=false){const f=pride?1.5:3;if(a.rage===1){a.rage=0;scale(a,1/f,true);a.Pl=Math.min(a.Pl,a.MaxPl);return true;}if(a.rage!==0||a.kaio!==0||(!pride&&(a.ss!==0||![0,1].includes(a.no)))||(pride&&![0,1,2].includes(a.ss)))return false;a.rage=1;a.pup=1;scale(a,f,true);return true;}
