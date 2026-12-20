import type {Mob} from "./combat.js";
export interface Trainee extends Mob {Ap:number;level:number}
export function spendAP(a:Trainee,stat:"Str"|"Def"|"Hp"|"KIA",amount:1|5){
 if(a.Ap<amount)return "insufficient";
 if(a[stat]+amount>a.level*(stat==="Hp"?20:10))return "cap";
 a.Ap-=amount;a[stat]+=amount;if(stat==="Hp")a.MaxHp+=amount;return "ok";
}
