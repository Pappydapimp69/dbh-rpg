import {dmRound} from "../compat/math.js";
export interface Mob {Hp:number;MaxHp:number;Str:number;Def:number;KIA:number;Pl:number;MaxPl:number;Exp:number;t_exp:number;enemy:number;kills:number;loc:[number,number,number]}
export function physicalAttack(a:Mob,b:Mob,level:()=>void){
 if(b.enemy===2)return {status:"protected",damage:0};
 if(b.enemy>1)return {status:"ignored",damage:0};
 if(b.Def===0)throw new Error("DM division by zero behavior requires reference verification");
 const damage=dmRound(a.Str/(b.Def/4));
 b.Hp-=damage;a.Exp+=b.t_exp;a.Pl+=b.t_exp;a.MaxPl+=b.t_exp;level();
 if(b.Hp<=0){b.loc=[2,2,2];b.Hp=b.MaxHp;a.kills++;}
 return {status:"hit",damage};
}
export function oozaru(a:Mob){a.Hp*=8;a.MaxHp*=8;a.Str*=8;a.Def*=8;a.KIA*=8;}
// Pure damage bands for SS/USS branches only. Base branch uses unresolved DM <<.
export function transformedKiDamage(kia:number,postCostPl:number,targetPl:number):number|null{
 const d=targetPl-postCostPl;
 const divisor=d<0?15:d<10000?20:d<50000?30:d<100000?60:d<200000?150:null;
 return divisor===null?null:dmRound(kia/divisor);
}
